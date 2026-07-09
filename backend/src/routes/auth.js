import User from '../models/User.js';

const registerSchema = {
  body: {
    type: 'object',
    required: ['name', 'email', 'password'],
    properties: {
      name:     { type: 'string', minLength: 1 },
      email:    { type: 'string', format: 'email' },
      password: { type: 'string', minLength: 6 },
    },
    additionalProperties: false,
  },
};

const loginSchema = {
  body: {
    type: 'object',
    required: ['email', 'password'],
    properties: {
      email:    { type: 'string', format: 'email' },
      password: { type: 'string', minLength: 1 },
    },
    additionalProperties: false,
  },
};

export default async function routes(fastify) {
  // POST /auth/register
  fastify.post('/register', { schema: registerSchema }, async (request, reply) => {
    const { name, email, password } = request.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return reply.code(409).send({ error: 'Email already in use.' });
    }

    const user = new User({ name, email, password });
    await user.save();

    const token = fastify.jwt.sign(
      { id: user._id, role: user.role },
      { expiresIn: '7d' }
    );

    return reply.code(201).send({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  });

  // POST /auth/login
  fastify.post('/login', { schema: loginSchema }, async (request, reply) => {
    const { email, password } = request.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return reply.code(401).send({ error: 'Invalid email or password.' });
    }

    const valid = await user.comparePassword(password);
    if (!valid) {
      return reply.code(401).send({ error: 'Invalid email or password.' });
    }

    const token = fastify.jwt.sign(
      { id: user._id, role: user.role },
      { expiresIn: '7d' }
    );

    return reply.send({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  });

  // GET /auth/me  (requires valid JWT)
  fastify.get('/me', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const user = await User.findById(request.user.id).select('-password');
    if (!user) {
      return reply.code(404).send({ error: 'User not found.' });
    }
    return reply.send({ user });
  });

  // PATCH /auth/me — update name
  fastify.patch('/me', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { name } = request.body ?? {};
    if (!name || !name.trim()) return reply.code(400).send({ error: 'Name is required.' });
    const user = await User.findByIdAndUpdate(
      request.user.id,
      { name: name.trim() },
      { new: true }
    ).select('-password');
    return reply.send({ user });
  });

  // PATCH /auth/password — change password
  fastify.patch('/password', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { currentPassword, newPassword } = request.body ?? {};
    if (!currentPassword || !newPassword) {
      return reply.code(400).send({ error: 'currentPassword and newPassword are required.' });
    }
    if (newPassword.length < 6) {
      return reply.code(400).send({ error: 'New password must be at least 6 characters.' });
    }
    const user = await User.findById(request.user.id);
    const valid = await user.comparePassword(currentPassword);
    if (!valid) return reply.code(401).send({ error: 'Current password is incorrect.' });
    user.password = newPassword;
    await user.save();
    return reply.send({ ok: true });
  });
}
