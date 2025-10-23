import Fastify from 'fastify'
import dotenv from 'dotenv'
import dbPlugin from './plugins/db.js'
import indexRoutes from './routes/index.js'
import usersRoutes from './routes/users.js'

dotenv.config()

const app = Fastify({ logger: true })

app.register(dbPlugin)
app.register(indexRoutes)
app.register(usersRoutes, { prefix: '/users' })

export default app
