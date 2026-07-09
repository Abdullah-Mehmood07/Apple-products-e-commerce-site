import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export default async function routes(fastify) {
  // GET / — return the current user's cart with products populated
  fastify.get('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const cart = await Cart.findOne({ user: request.user.id }).populate('items.product');
    return reply.send({ cart: cart ?? { items: [] } });
  });

  // POST /add — add item or increment qty if same product+variant already in cart
  fastify.post('/add', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { productId, variant } = request.body ?? {};
    if (!productId) return reply.status(400).send({ error: 'productId is required' });

    // Accept slug id or MongoDB ObjectId
    const product = await Product.findOne({ id: productId }) ?? await Product.findById(productId).catch(() => null);
    if (!product) return reply.status(404).send({ error: 'Product not found' });
    const resolvedId = product._id;

    let cart = await Cart.findOne({ user: request.user.id });

    if (!cart) {
      cart = new Cart({ user: request.user.id, items: [] });
    }

    const existing = cart.items.find(
      (item) =>
        item.product.toString() === resolvedId.toString() &&
        (item.variant ?? null) === (variant ?? null)
    );

    if (existing) {
      existing.qty += 1;
    } else {
      cart.items.push({ product: resolvedId, variant: variant ?? null, qty: 1 });
    }

    await cart.save();
    await cart.populate('items.product');

    return reply.status(200).send({ cart });
  });

  // PUT /update — adjust qty by delta at a given index; remove item if qty drops below 1
  fastify.put('/update', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { index, delta } = request.body ?? {};
    if (index === undefined || delta === undefined) {
      return reply.status(400).send({ error: 'index and delta are required' });
    }

    const cart = await Cart.findOne({ user: request.user.id });
    if (!cart) return reply.status(404).send({ error: 'Cart not found' });

    if (index < 0 || index >= cart.items.length) {
      return reply.status(400).send({ error: 'Invalid item index' });
    }

    cart.items[index].qty += delta;

    if (cart.items[index].qty < 1) {
      cart.items.splice(index, 1);
    }

    await cart.save();
    await cart.populate('items.product');

    return reply.send({ cart });
  });

  // DELETE /clear — empty the cart
  fastify.delete('/clear', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    await Cart.findOneAndUpdate(
      { user: request.user.id },
      { $set: { items: [] } },
      { new: true }
    );
    return reply.send({ message: 'Cart cleared' });
  });
}
