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

async function createUser(username, email, password) {
  try {
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser =
      "INSERT INTO users (username, email, password) VALUES($1,$2,$3) RETURNING id, username, email";
  } catch (error) {
    console.error("Failed to create new user model error", error);
  }
}
