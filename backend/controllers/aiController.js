
const { GoogleGenAI } = require("@google/genai");
const aiConversationModel = require("../models/aiConversationModel");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function chatWithAI(req, res) {
    try {
        const { language, level, messages } = req.body;
        const userId = req.user.userId;

        if (!language || !level || !Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Language, level, and messages are required."
            });
        }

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

        const latestMessage = messages[messages.length - 1];

        if (latestMessage.role !== "user" || !latestMessage.text?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid user message."
            });
        }

        // Prepare the complete conversation history
        const chatHistory = messages.map((message) => ({
            role: message.role,
            parts: [{ text: message.text }]
        }));

        // Generate AI response
        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: chatHistory,
            config: {
                systemInstruction: `
                    You are LinguaLearn's friendly language conversation partner.

                    Help the learner practice ${language}.
                    Their current level is ${level}.

                    Prioritize natural, enjoyable conversation.
                    Ask one relevant follow-up question at a time.
                    Keep replies short and suitable for the learner's level.
                    Use ${language} naturally and include a brief English translation
                    when helpful, especially for beginners.

                    Do not give long grammar explanations unless the learner asks.
                    If the learner makes a mistake, gently show the corrected
                    sentence and briefly explain only what is necessary.

                    Be warm, encouraging, and realistic.
                    Make the learner feel like they are talking to a real
                    conversation partner, not reading a textbook.
                `
            }
        });

        const aiReply = response.text;

        if (!aiReply) {
            throw new Error("The AI returned an empty response.");
        }

        // Find or create the user's conversation
        aiConversationModel.getConversation(userId, language, (error, results) => {
            if (error) {
                console.error("Conversation lookup error:", error);
                return res.status(500).json({
                    success: false,
                    message: "Could not save your conversation."
                });
            }

            function saveConversation(conversationId) {
                // Save user's message
                aiConversationModel.saveMessage(
                    conversationId,
                    "user",
                    latestMessage.text,
                    (error) => {
                        if (error) {
                            console.error("User message save error:", error);
                            return res.status(500).json({
                                success: false,
                                message: "Could not save your message."
                            });
                        }

                        // Save AI response
                        aiConversationModel.saveMessage(
                            conversationId,
                            "model",
                            aiReply,
                            (error) => {
                                if (error) {
                                    console.error("AI message save error:", error);
                                    return res.status(500).json({
                                        success: false,
                                        message: "Could not save the AI reply."
                                    });
                                }

                                res.json({
                                    success: true,
                                    reply: aiReply
                                });
                            }
                        );
                    }
                );
            }

            if (results.length > 0) {
                saveConversation(results[0].conversation_id);
            } else {
                aiConversationModel.createConversation(
                    userId,
                    language,
                    (error, result) => {
                        if (error) {
                            console.error("Conversation creation error:", error);
                            return res.status(500).json({
                                success: false,
                                message: "Could not create your conversation."
                            });
                        }

                        saveConversation(result.insertId);
                    }
                );
            }
        });

       } catch (error) {
        console.error("Gemini error:", error);

        // Handle Gemini daily quota limit
        if (
            error.status === 429 ||
            error.message?.includes("RESOURCE_EXHAUSTED") ||
            error.message?.includes("quota")
        ) {
            return res.status(429).json({
                success: false,
                message: "Our AI tutor has reached its daily usage limit. Please try again later."
            });
        }

        res.status(500).json({
            success: false,
            message: "Our AI tutor is temporarily unavailable. Please try again later."
        });
    }
}

module.exports = { chatWithAI };
