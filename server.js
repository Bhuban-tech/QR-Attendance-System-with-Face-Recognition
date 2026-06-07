require('dotenv').config()         

const express      = require('express')
const cors         = require('cors')
const helmet       = require('helmet')
const errorHandler = require('./src/middleware/errorHandler')
const requestMeta  = require('./src/middleware/requestMeta')
const { sequelize } = require('./src/models')

const app = express()

// ─── MIDDLEWARE ──────────────────────────────────
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(requestMeta)

// ─── HEALTH CHECK ───────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'QR Attendance API Running ' })
})

app.use('/api', require('./src/routes'))

// ─── ERROR HANDLER (always last!) ───────────────
app.use(errorHandler)

// ─── START SERVER ───────────────────────────────
const PORT = process.env.PORT || 5000

sequelize.authenticate()
  .then(() => {
    console.log('Database connected ')
    return sequelize.sync({ alter: true })  
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch(err => {
    console.error('Error ', err.message) 
  })