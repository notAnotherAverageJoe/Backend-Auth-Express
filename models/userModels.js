const db = require("../config/db");
const bcrypt = require("bcryptjs");

// search for user
async function searchForUser() {
  const usersQuery = "SELECT * FROM users";
  const result = await db.query(usersQuery);
  return result.rows;
}
