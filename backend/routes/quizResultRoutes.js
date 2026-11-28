
const express = require("express");
const router = express.Router();

const quizResultController = require("../controllers/quizResultController");
const authMiddleware = require("../middleware/authMiddleware");

// Protect all quiz result routes
router.use(authMiddleware);

// Save a quiz result
router.post("/", quizResultController.saveQuizResult);

// Get quiz history
router.get("/", quizResultController.getQuizResults);

// Get best scores
router.get("/best-scores", quizResultController.getBestLessonScores);

module.exports = router;
