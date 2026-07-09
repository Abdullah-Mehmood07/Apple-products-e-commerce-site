import fp from 'fastify-plugin'
import fastifyEnv from '@fastify/env'

const schema = {
  type: 'object',
  required: ['MONGODB_URI', 'JWT_SECRET'],
  properties: {
    PORT: {
      type: 'integer',
      default: 3000,
    },
    MONGODB_URI: {
      type: 'string',
    },
    JWT_SECRET: {
      type: 'string',
    },
  },
}

export default fp(async function (fastify) {
  await fastify.register(fastifyEnv, {
    schema,
    dotenv: true,
  })
})
