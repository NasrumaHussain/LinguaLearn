
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

// All user routes require login
router.use(authMiddleware);

// Get profile
router.get("/profile", userController.getProfile);

// Update profile
router.put("/profile", userController.updateProfile);

// Change password
router.put("/password", userController.changePassword);

module.exports = router;
