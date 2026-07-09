import fp from 'fastify-plugin'
import mongoose from 'mongoose'

export default fp(async function (fastify) {
  await mongoose.connect(fastify.config.MONGODB_URI)
  fastify.log.info('MongoDB connected')

  fastify.addHook('onClose', async () => {
    await mongoose.disconnect()
    fastify.log.info('MongoDB disconnected')
  })
})
