require("dotenv").config();

const db = require("../config/db");
const userModels = require("../models/userModels");
const jwt = require("jsonwebtoken");
const auth = require("bcryptjs");

const collectAllUsers = async (req, res) => {
  try {
    const users = await userModels.searchForUser();
    return res
      .status(200)
      .json({ message: "All users found", allUsers: users });
  } catch (error) {
    console.error("Failed to collect all users", errors);
    return res.status(500).json({ error: "Failed to find users" });
  }
};

const userFoundWithTheEmail = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Missing email" });
  }

  try {
    const userFound = await userModels.getUserByEmail(email);
    if (!userFound) {
      return res
        .status(404)
        .json({ error: "Failed to find a user with this email" });
    }

    return res.status(200).json({ user: userFound });
  } catch (error) {
    console.error("Failed to find user with that email", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const checkForUser = await userModels.getUserByEmail(email);
    if (checkForUser) {
      return res.status(400).json({ error: "Email already exists" });
    }
    const user = await userModels.createUser(username, email, password);
    return res.status(201).json({ message: "New user created", newUser: user });
  } catch (error) {
    console.error("Failed to register new user", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const userLogin = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await userModels.getUserByEmail(email);
    if (!user) {
      res.status(401).json({ message: "Invalid email or password" });
    }
    const matching = await auth.compare(password, user.password);
    if (!matching) {
      return res.status(401).json({ error: "invalid password or email" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    // debugging only
    console.log({
      userId: user.id,
      userEmail: user.email,
      name: user.username,
    });
    return res.status(200).json({ message: "Successfully logged in!", token });
  } catch (error) {
    console.error("Login failed", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  const { username, email, password } = req.body;
  try {
    const user = await userModels.userChanges(id, {
      username,
      email,
      password,
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
    }
    return res.json({ user });
  } catch (error) {
    console.error("Failed to update user", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const deleteUser = async (req, res) => {
  const id = req.user.id;
  try {
    const user = await userModels.deleteUserById(id);
    if (!user || user.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ message: "User deleted" });
  } catch (error) {
    console.error("delete controller failed to remove user", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
module.exports = {
  collectAllUsers,
  userFoundWithTheEmail,
  registerUser,
  userLogin,
  updateUser,
  deleteUser,
};
