const express = require("express");
const router = express.Router();

const {
  login,
  updateProfile,
  changePassword,
  getProfile
} = require("../controllers/mobileAuthController");

// 🔐 Login
router.post("/login", login);

// 👤 Update Profile
router.put("/update-profile", updateProfile);

// 🔑 Change Password
router.post("/change-password", changePassword);

// 📄 Get Profile
router.get("/profile/:id", getProfile);

module.exports = router;
