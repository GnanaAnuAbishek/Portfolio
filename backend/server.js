import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import connectDB from './config/db.js'
import seedProjects from './seedProjects.js'
import contactRoutes from './routes/contactRoutes.js'
import projectRoutes from './routes/projectRoutes.js'

const app = express()
const port = Number(process.env.PORT) || 5000

app.disable('x-powered-by')
app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map((origin) => origin.trim()) : 'http://localhost:5173',
}))
app.use(express.json({ limit: '20kb' }))
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false }))

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/projects', projectRoutes)
app.use('/api/contact', contactRoutes)

app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` }))
app.use((error, _req, res, _next) => {
  console.error(error)
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body must be valid JSON.' })
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Submitted data is invalid.' })
  }
  return res.status(500).json({ message: 'An unexpected server error occurred.' })
})

try {
  await connectDB()
  await seedProjects()
  app.listen(port, () => console.log(`Portfolio API listening on port ${port}`))
} catch (error) {
  console.error('Unable to start API:', error.message)
  process.exitCode = 1
}
