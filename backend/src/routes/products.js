import Product from '../models/Product.js';

const createProductSchema = {
  body: {
    type: 'object',
    required: ['id', 'name'],
    properties: {
      id:          { type: 'string', minLength: 1 },
      name:        { type: 'string' },
      tagline:     { type: 'string' },
      category:    { type: 'string' },
      price:       { type: 'string' },
      badge:       { type: 'string' },
      badgeColor:  { type: 'string' },
      accentHue:   { type: 'string' },
      imageSrc:    { type: 'string' },
      videoSrc:    { type: 'string' },
      specs:       {
        type: 'array',
        items: {
          type: 'object',
          properties: { key: { type: 'string' }, value: { type: 'string' } },
        },
      },
      description: { type: 'array', items: { type: 'string' } },
      variants:    { type: 'array', items: { type: 'string' } },
      stock:       { type: 'number' },
    },
    additionalProperties: false,
  },
};

const listQuerySchema = {
  querystring: {
    type: 'object',
    properties: {
      category: { type: 'string' },
      search:   { type: 'string' },
    },
    additionalProperties: false,
  },
};

export default async function routes(fastify) {
  // GET /products  — optional ?category= and ?search=
  fastify.get('/', { schema: listQuerySchema }, async (request, reply) => {
    const { category, search } = request.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      const re = new RegExp(search, 'i');
      filter.$or = [{ name: re }, { tagline: re }];
    }

    const products = await Product.find(filter).lean();
    return reply.send({ products });
  });

  // GET /products/:id  — match on the slug `id` field, not _id
  fastify.get('/:id', async (request, reply) => {
    const product = await Product.findOne({ id: request.params.id }).lean();
    if (!product) {
      return reply.code(404).send({ error: 'Product not found.' });
    }
    return reply.send({ product });
  });

  // POST /products  — admin only
  fastify.post(
    '/',
    { preHandler: [fastify.adminOnly], schema: createProductSchema },
    async (request, reply) => {
      const product = new Product(request.body);
      await product.save();
      return reply.code(201).send({ product });
    }
  );

  // PUT /products/:id  — admin only
  fastify.put(
    '/:id',
    { preHandler: [fastify.adminOnly] },
    async (request, reply) => {
      const product = await Product.findOneAndUpdate(
        { id: request.params.id },
        request.body,
        { new: true, runValidators: true }
      ).lean();
      if (!product) return reply.code(404).send({ error: 'Product not found.' });
      return reply.send({ product });
    }
  );

  // DELETE /products/:id  — admin only
  fastify.delete(
    '/:id',
    { preHandler: [fastify.adminOnly] },
    async (request, reply) => {
      const product = await Product.findOneAndDelete({ id: request.params.id });
      if (!product) return reply.code(404).send({ error: 'Product not found.' });
      return reply.send({ message: 'Product deleted.' });
    }
  );
}
