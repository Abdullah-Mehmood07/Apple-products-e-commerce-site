import User from '../models/User.js';
import Product from '../models/Product.js';

export default async function routes(fastify) {
  // GET / — return the current user's wishlist with products populated
  fastify.get('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const user = await User.findById(request.user.id).populate('wishlist');
    return reply.send({ wishlist: user.wishlist });
  });

  // POST /add — add a product to the wishlist (idempotent)
  fastify.post('/add', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { productId } = request.body ?? {};
    if (!productId) return reply.status(400).send({ error: 'productId is required' });

    // Accept slug id or MongoDB ObjectId
    const product = await Product.findOne({ id: productId }) ?? await Product.findById(productId).catch(() => null);
    if (!product) return reply.status(404).send({ error: 'Product not found' });

    const user = await User.findByIdAndUpdate(
      request.user.id,
      { $addToSet: { wishlist: product._id } },
      { new: true }
    ).populate('wishlist');

    return reply.send({ wishlist: user.wishlist });
  });

  // DELETE /:productId — remove a product from the wishlist
  fastify.delete('/:productId', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const user = await User.findByIdAndUpdate(
      request.user.id,
      { $pull: { wishlist: request.params.productId } },
      { new: true }
    ).populate('wishlist');

    return reply.send({ wishlist: user.wishlist });
  });
}
