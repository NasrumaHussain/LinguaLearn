
const express = require("express");
const router = express.Router();

const lessonController = require("../controllers/lessonController");

// GET lessons for a specific language
router.get("/:languageId", lessonController.getLessons);

module.exports = router;
