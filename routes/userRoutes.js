const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  collectAllUsers,
  userFoundWithTheEmail,
  registerUser,
  userLogin,
  updateUser,
  deleteUser,
} = require("../controllers/userControllers");

router.get("/users", authMiddleware, collectAllUsers);
router.post("/users", userFoundWithTheEmail);
router.post("/users/register", registerUser);
router.post("/users/login", userLogin);
router.patch("/users/:id", updateUser);
router.delete("/users", authMiddleware, deleteUser);

module.exports = router;
