const db = require("../config/db");
const bcrypt = require("bcryptjs");

// search for user
async function searchForUser() {
  const usersQuery = "SELECT * FROM users";
  const result = await db.query(usersQuery);
  return result.rows;
}
// check for account with matching email
async function getUserByEmail(email) {
  const emailQuery = "SELECT * FROM users WHERE email = $1";
  const results = await db.query(emailQuery, [email]);
  return results.rows[0];
}
// create a new user
async function createUser(username, email, password) {
  try {
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser =
      "INSERT INTO users (username, email, password) VALUES($1,$2,$3) RETURNING id, username, email";
    const result = await db.query(newUser, [username, email, hashedPassword]);
    return result.rows[0];
  } catch (error) {
    console.error("Failed to create new user model error", error);
  }
}
// update an existing user
async function userChanges(id, usersInfo) {
  try {
    const { username, email, password } = usersInfo;
    if (!username || !email || !password) {
      throw new Error("Missing required user information");
    }
    const updateQuery =
      "UPDATE users SET username = $1, email = $2, password = $3 WHERE id = $4 RETURNING *";
    const result = await db.query(updateQuery, [username, email, password, id]);
    return result.rows[0];
  } catch (error) {
    console.error("Failed to update users information", error);
  }
}
// delete a existing user
async function deleteUserById(id) {
  try {
    if (!id) {
      throw new Error("No Id Found");
    }
    const deleteUserQuery = "DELETE FROM users WHERE id = $1";
    const result = await db.query(deleteUserQuery, [id]);
    if (result.rowCount === 0) {
      throw new Error("User not found");
    }
    return { message: "User deleted", user: result.rows[0] };
  } catch (error) {
    console.error("Failed to delete user", error);
    throw error;
  }
}

module.exports = {
  searchForUser,
  getUserByEmail,
  createUser,
  userChanges,
  deleteUserById,
};
