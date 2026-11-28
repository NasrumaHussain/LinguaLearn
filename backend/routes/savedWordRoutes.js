
const express = require("express");
const router = express.Router();

const savedWordController = require("../controllers/savedWordController");
const authMiddleware = require("../middleware/authMiddleware");

// All routes require login
router.use(authMiddleware);

// Save a word
router.post("/", savedWordController.saveWord);

// Get saved words
router.get("/", savedWordController.getSavedWords);

// Remove a saved word
router.delete("/:wordId", savedWordController.removeSavedWord);

module.exports = router;
