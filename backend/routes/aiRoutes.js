
const express = require("express");
const router = express.Router();

const aiController = require("../controllers/aiController");
const aiConversationController = require("../controllers/aiConversationController");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

// Send a message to the AI
router.post("/chat", aiController.chatWithAI);

// Load saved conversation for a language
router.get("/history/:language", aiConversationController.getConversationHistory);

router.delete("/history/:language", aiConversationController.deleteConversation);

module.exports = router;
