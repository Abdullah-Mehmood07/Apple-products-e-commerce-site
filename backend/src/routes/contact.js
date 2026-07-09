import Contact from '../models/Contact.js'

export default async function routes(fastify) {
  fastify.post('/', async (request, reply) => {
    const { name, email, subject, message, type } = request.body ?? {}
    if (!name || !email || !message) {
      return reply.status(400).send({ error: 'name, email and message are required' })
    }
    await Contact.create({ name, email, subject: subject ?? '', message, type: type ?? 'General' })
    return reply.status(201).send({ ok: true })
  })
}
