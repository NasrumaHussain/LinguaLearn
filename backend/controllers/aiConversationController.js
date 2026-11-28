
const aiConversationModel = require("../models/aiConversationModel");

function getConversationHistory(req, res) {
    const userId = req.user.userId;
    const language = req.params.language;

    const supportedLanguages = [
        "Korean",
        "Bangla",
        "Japanese",
        "Hindi",
        "Mandarin Chinese"
    ];

    if (!supportedLanguages.includes(language)) {
        return res.status(400).json({
            success: false,
            message: "Unsupported language."
        });
    }

    aiConversationModel.getConversation(userId, language, (error, results) => {
        if (error) {
            console.error("Conversation lookup error:", error);
            return res.status(500).json({
                success: false,
                message: "Could not load conversation."
            });
        }

        // No previous conversation yet
        if (results.length === 0) {
            return res.json({
                success: true,
                messages: []
            });
        }

        const conversationId = results[0].conversation_id;

        aiConversationModel.getMessages(conversationId, (error, messages) => {
            if (error) {
                console.error("Message loading error:", error);
                return res.status(500).json({
                    success: false,
                    message: "Could not load messages."
                });
            }

            res.json({
                success: true,
                messages: messages.map((message) => ({
                    role: message.role,
                    text: message.message_text
                }))
            });
        });
    });
}

function deleteConversation(req, res) {
    const userId = req.user.userId;
    const language = req.params.language;

    const supportedLanguages = [
        "Korean",
        "Bangla",
        "Japanese",
        "Hindi",
        "Mandarin Chinese"
    ];

    if (!supportedLanguages.includes(language)) {
        return res.status(400).json({
            success: false,
            message: "Unsupported language."
        });
    }

    aiConversationModel.deleteConversation(userId, language, (error) => {
        if (error) {
            console.error("Conversation deletion error:", error);

            return res.status(500).json({
                success: false,
                message: "Could not delete conversation."
            });
        }

        res.json({
            success: true,
            message: "Conversation deleted successfully."
        });
    });
}

module.exports = { getConversationHistory,
                   deleteConversation
                 };
