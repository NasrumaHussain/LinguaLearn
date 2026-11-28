
const express = require("express");
const router = express.Router();

const feedbackController = require("../controllers/feedbackController");
const authMiddleware = require("../middleware/authMiddleware");

// Feedback submission requires login
router.use(authMiddleware);

router.post("/", feedbackController.submitFeedback);

module.exports = router;
