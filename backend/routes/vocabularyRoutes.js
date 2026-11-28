
const express = require("express");
const router = express.Router();

const vocabularyController = require("../controllers/vocabularyController");

// GET vocabulary for a specific lesson
router.get("/:lessonId", vocabularyController.getVocabulary);

module.exports = router;
