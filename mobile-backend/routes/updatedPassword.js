const express = require('express')
const updatedPasswordRouter = express.Router()
const {updateUserPassword } = require('../config/auth.helper')
updatedPasswordRouter.post("/updatedPassword", async (req, res, nex) => { 
  try {
     console.log("Updating Password for ", req.body)
    const { username, newPassword } = req.body
    const result = await updateUserPassword(username, newPassword)
    if (!result) {
      return res.status(404).json({ message: "Unable to update password due to user mismatch" })
    }
    res.status(200).json({
    message: 'Updated Password',
    data: req.body
  })
   } catch (err) {
    console.error("Error in updating API", error)
    return res.status(500).json(error)
   }

})

module.exports = updatedPasswordRouter


