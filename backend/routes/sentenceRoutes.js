const express = require("express");
const router = express.Router();

const sentenceController = require("../controllers/sentenceController");
const authMiddleware = require("../middleware/authMiddleware");

// Protect the sentence route
router.use(authMiddleware);

// Get sentences by language ID
router.get("/:languageId", sentenceController.getSentencesByLanguage);

module.exports = router;