const express = require('express')
const searchUserRouter = express.Router()
const { findUserByUsername } = require('../config/auth.helper')
searchUserRouter.post("/searchUser", async (req, res, nex) => { 
  try {
    console.log("Searching user for ", req.body)
    const username = req.body.username

    const normalizedUsername = username.trim().toLowerCase()
    const user = await findUserByUsername(normalizedUsername)
    if(!user) {
      return res.status(400).send("username not found")
    }
    res.status(200).json({
    message: 'User name authenticated',
    data: req.body
  })
   } catch (err) {
    console.error("Error in searchuser API", error)
    return res.status(500).json(error)
   }

})

module.exports = searchUserRouter

