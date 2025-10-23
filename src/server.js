import app from './app.js'

const start = async () => {
    try {
        await app.listen({ port: process.env.PORT || 3001 })
        console.log(`🚀 Server running at http://localhost:${process.env.PORT || 3001}`)
    } catch (err) {
        app.log.error(err)
        process.exit(1)
    }
}

start()
