import express    from 'express'
import cors       from 'cors'
import helmet     from 'helmet'
import dotenv     from 'dotenv'
import path       from 'path'
import { fileURLToPath } from 'url'
import mongoose   from 'mongoose'
import contactRoutes from './routes/contact.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app       = express()
const PORT      = process.env.PORT || 5000

// ── MIDDLEWARE ──
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors())
app.use(express.json())

// ── API ──
app.use('/api/contact', contactRoutes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

// ── SERVE FRONTEND (index.html) ──
app.use(express.static(path.join(__dirname, '../client')))

// All routes → index.html
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'))
})

// ── MONGODB ──
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/drexumi')
  .then(() => console.log('✅  MongoDB connected'))
  .catch(e  => console.warn('⚠️   MongoDB not connected:', e.message))

// ── START ──
app.listen(PORT, () => {
  console.log(`🚀  DREXUMI running → http://localhost:${PORT}`)
})
