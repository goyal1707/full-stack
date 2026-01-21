
const express = require('express')
const authenticate = express.Router()
const bcrypt = require('bcrypt')
const { databases, ID, Query } = require('../config/appwrite') 
const { verifyPassword, findUserByUsername } = require('../config/auth.helper')
const jwt = require('jsonwebtoken')
const SECRET_KEY = 'saurabh-goyal2810';

authenticate.post("/authenticate", async (req, res, nex) => { 
 try{
    console.log("Authenticate Data", req.body)
    const { username , password} = req.body
    const normalizedUsername = username.trim().toLowerCase()
    const user = await findUserByUsername(normalizedUsername)
    if(!user) {
      return res.status(400).send("username not found")
    }

  const iSPasswordVerified = await verifyPassword(password, user.password) 
  if(!iSPasswordVerified) {
    return res.status(400).send("Incorrect Password")
  }
  const token = jwt.sign(
    { username: normalizedUsername },
    SECRET_KEY,
    {expiresIn: '1h'}
  );

  res.status(200).json({
    message: 'Login Success',
    token: token
  })

 } catch(error) {
    console.error("Unable to Authenticate ", error)
    console.error(JSON.stringify(error, null, 2))
    return res.status(500).json(error)
 }
})

module.exports = authenticate