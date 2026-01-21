const express = require('express')
const userDetailsRouter = express.Router()
const { databases, ID, Query } = require('../config/appwrite') 
const { verifyPassword, findUserByUsername } = require('../config/auth.helper')
const authMiddleware = require('../middleware/auth.middleware')

userDetailsRouter.post("/userDetails", authMiddleware, async (req, res, nex) => { 
   try {
    console.log("User Details", req.body)
    const { username } = req.body
    const normalizedUsername = username.trim().toLowerCase()
    const user = await findUserByUsername(normalizedUsername)
    if(!user) {
      return res.status(400).send("username not found")
    } 
    res.status(200).json({
    message: 'User Details Fetched',
    data: user
  })
    } catch(error) {
    console.error("Unable to Authenticate ", error)
    console.error(JSON.stringify(error, null, 2))
    return res.status(500).json(error)
 }
})


module.exports = userDetailsRouter