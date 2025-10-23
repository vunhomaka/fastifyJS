import fp from 'fastify-plugin'
import mysql from 'mysql2/promise'

export default fp(async (fastify, opts) => {
    const connection = await mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME || 'test_db',
        port: process.env.DB_PORT || 3309,
        waitForConnections: true,
        connectionLimit: 10,
    })

    fastify.decorate('db', connection)
})
