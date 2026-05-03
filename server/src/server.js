import http from 'http'
import express from 'express'
import cors from 'cors'

import MaterialsRoute from './routes/materials.js'
import ProductsRoute from './routes/products.js'

const app = express()

// middlewares
app.use(cors())
app.use(express.json())

// routes
app.use('/api/materials', MaterialsRoute)
app.use('/api/products', ProductsRoute)

const httpServer = http.createServer(app)

function startServer(port=5000) {
    httpServer.listen(port, () => console.log(`Сервер запущен по адресу: http://localhost:${port}`))
}

export default startServer
