import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import authRouter from './routes/auth'


const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/auth', authRouter)


app.get('/api/health', (_, res) => res.json({ ok: true }))

app.listen(PORT, () => console.log(`🚀 Backend corriendo en http://localhost:${PORT}`))