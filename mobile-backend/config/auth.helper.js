const bcrypt = require('bcrypt')
const { databases, Query } = require("./appwrite")

const DATABASE_ID = "69664c6f00277e5a96b5"
const COLLECTION_ID = "userDetail"

const findUserByUsername = async (username) => { 
    const result = await databases.listDocuments(
      DATABASE_ID,
      COLLECTION_ID,
      [Query.equal("username", username)]
  )
    if (result.total === 0) {
      return null
    }

    return result.documents[0]
}

const verifyPassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword)
}

const updateUserPassword = async (username, newPassword) => { 
  const user = await findUserByUsername(username)
  if (!user) {
    return null
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10)

  const updatedUser = await databases.updateDocument(
    DATABASE_ID,
    COLLECTION_ID,
    user.$id,
    {
      password: hashedPassword
    }
  )
  return updatedUser
}

module.exports = {
  findUserByUsername,
  verifyPassword,
  updateUserPassword
}