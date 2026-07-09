import Fastify from 'fastify'
import envPlugin from './plugins/env.js'
import dbPlugin from './plugins/db.js'
import jwtPlugin from './plugins/jwt.js'
import corsPlugin from '@fastify/cors'

import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import cartRoutes from './routes/cart.js'
import orderRoutes from './routes/orders.js'
import wishlistRoutes from './routes/wishlist.js'
import contactRoutes from './routes/contact.js'

const fastify = Fastify({ logger: true })

// Plugins — order matters: env first so config is available to db and jwt
await fastify.register(envPlugin)
await fastify.register(corsPlugin, {
  origin: process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map(s => s.trim())
    : true,
  credentials: true,
})
await fastify.register(dbPlugin)
await fastify.register(jwtPlugin)

// Routes
fastify.register(authRoutes, { prefix: '/api/auth' })
fastify.register(productRoutes, { prefix: '/api/products' })
fastify.register(cartRoutes, { prefix: '/api/cart' })
fastify.register(orderRoutes, { prefix: '/api/orders' })
fastify.register(wishlistRoutes, { prefix: '/api/wishlist' })
fastify.register(contactRoutes,  { prefix: '/api/contact' })

try {
  await fastify.listen({ port: process.env.PORT || 3000, host: '0.0.0.0' })
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}
