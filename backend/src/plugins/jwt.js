import fp from 'fastify-plugin'
import fastifyJwt from '@fastify/jwt'

export default fp(async function (fastify) {
  fastify.register(fastifyJwt, {
    secret: fastify.config.JWT_SECRET,
  })

  fastify.decorate('authenticate', async function (request, reply) {
    try {
      await request.jwtVerify()
    } catch (err) {
      reply.send(err)
    }
  })
})
