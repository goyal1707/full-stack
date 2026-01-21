

const express = require('express')
const signUpRouter = express.Router()
const path = require('path')

const bcrypt = require('bcrypt')
const { databases, ID, Query } = require('../config/appwrite') 

signUpRouter.post("/signUp", async (req, res, nex) => {
  try {
  console.log("Signup Data", req.body)
  const { username , password, phone, dob, photo} = req.body
  const normalizedUsername = username.trim().toLowerCase()
  const exisitingUser = await databases.listDocuments( 
    "69664c6f00277e5a96b5",
    "userDetail",
    [Query.equal("username", normalizedUsername)]
  )
  if(exisitingUser.total > 0){
    return res.status(400).send("user already exist")
  }

  const hashedPassword = await bcrypt.hash(password, 10) // Hasinging of Password
  await databases.createDocument(
    "69664c6f00277e5a96b5",
    "userDetail",
    ID.unique(),
    {
      username: normalizedUsername,
      password: hashedPassword,
      mobileNo: phone,
      dob: dob,
      photo: "photo"
    }
  );
  res.status(200).json({
    message: 'Signup done',
    data: req.body
  })
} catch (error) {
    console.error("Unable to Add value to database", error)
    console.error(JSON.stringify(error, null, 2))
    return res.status(500).json(error)
  }
}) 

module.exports = signUpRouter
