const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

mongoose
  .connect('mongodb://127.0.0.1:27017/authSystem')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err))

// REGISTER ROUTE DIRECTLY
app.post('/api/auth/register', async (req, res) => {

  res.json({
    message: 'User registered successfully'
  })

})

// LOGIN ROUTE DIRECTLY
app.post('/api/auth/login', async (req, res) => {

  res.json({
    token: 'sample_token'
  })

})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})