const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
const port = 1000
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/epms'

app.use(express.json())

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('MongoDB connected')
  })
  .catch((error) => {
    console.log('MongoDB connection error:', error.message)
  })

app.get('/', (req, res) => {
  res.send('running on server')
})

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`)
})
