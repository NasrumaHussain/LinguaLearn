
const express = require("express");
const router = express.Router();

const languageController = require("../controllers/languageController");

// GET all languages
router.get("/", languageController.getLanguages);

module.exports = router;
