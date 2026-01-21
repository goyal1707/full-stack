const express = require('express')
const cors = require('cors')
const app = express()

//Local Module
const signUpRouter = require('./routes/signUp')
const authenticateRouter = require('./routes/authenticate')
const userDetailsRouter = require('./routes/userDetails')
const searchUserRouter = require('./routes/searchUser')
const updatedPasswordRouter = require('./routes/updatedPassword')
app.use(cors())
app.use(express.json()) 
app.use(express.urlencoded({ extended: true }))

app.use('/api', signUpRouter)
app.use('/api', authenticateRouter)
app.use('/api', userDetailsRouter)
app.use('/api', searchUserRouter)
app.use('/api', updatedPasswordRouter)

const PORT = 2025
app.listen(PORT, () => {
  console.log(`Server is running in PORT  - http://localhost:${PORT}`)
})
