const db = require("../config/db");
const bcrypt = require("bcryptjs");

async function searchForUsers() {
  const usersQuery = "SELECT * FROM users";
  const result = await db.query(usersQuery);
  return result.rows;
}
