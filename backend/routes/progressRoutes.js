
const express = require("express");
const router = express.Router();

const progressController = require("../controllers/progressController");
const authMiddleware = require("../middleware/authMiddleware");

// Protect all progress routes
router.use(authMiddleware);

// Get lesson progress
router.get("/", progressController.getUserProgress);

// Update lesson progress
router.put("/", progressController.setLessonProgress);

module.exports = router;
