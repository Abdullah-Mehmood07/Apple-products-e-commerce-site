import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

function generateReference() {
  const year = new Date().getFullYear();
  const digits = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
  return `NR-${year}-${digits}`;
}

export default async function routes(fastify) {
  // GET / — admin sees all orders, customer sees their own
  fastify.get('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const filter = request.user.role === 'admin' ? {} : { user: request.user.id };
    const orders = await Order.find(filter)
      .populate('items.product')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    return reply.send({ orders });
  });

  // GET /:id — single order (must belong to the current user)
  fastify.get('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const order = await Order.findOne({
      _id: request.params.id,
      user: request.user.id,
    }).populate('items.product');

    if (!order) return reply.status(404).send({ error: 'Order not found' });
    return reply.send({ order });
  });

  // PUT /:id/status — admin updates order status
  fastify.put('/:id/status', { preHandler: [fastify.adminOnly] }, async (request, reply) => {
    const { status } = request.body
    const allowed = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
    if (!allowed.includes(status)) {
      return reply.code(400).send({ error: 'Invalid status.' })
    }
    const order = await Order.findByIdAndUpdate(
      request.params.id,
      { status },
      { new: true }
    ).populate('items.product').populate('user', 'name email')
    if (!order) return reply.code(404).send({ error: 'Order not found.' })
    return reply.send({ order })
  })

  // POST / — create a new order and clear the user's cart
  fastify.post('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { items, delivery, paymentMethod, total } = request.body ?? {};

    if (!items?.length || !delivery || !paymentMethod || total === undefined) {
      return reply.status(400).send({ error: 'items, delivery, paymentMethod, and total are required' });
    }

    // Map incoming items (productId) to the Order schema field name (product)
    const mappedItems = items.map(({ productId, variant, qty, price }) => ({
      product: productId,
      variant,
      qty,
      price,
    }));

    // Ensure unique reference — retry on the rare collision
    let reference;
    let attempts = 0;
    do {
      reference = generateReference();
      attempts++;
      // eslint-disable-next-line no-await-in-loop
      const conflict = await Order.exists({ reference });
      if (!conflict) break;
    } while (attempts < 10);

    const order = await Order.create({
      user: request.user.id,
      items: mappedItems,
      delivery,
      paymentMethod,
      total,
      reference,
    });

    // Clear the user's cart after a successful order
    await Cart.findOneAndUpdate({ user: request.user.id }, { $set: { items: [] } });

    await order.populate('items.product');

    return reply.status(201).send({ order });
  });
}
