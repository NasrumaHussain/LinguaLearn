
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://nasrumahussain.github.io"
    ]
}));

app.use(express.json({ limit: "32kb" }));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const supportedLanguages = [
    "Korean",
    "Bangla",
    "Japanese",
    "Hindi",
    "Mandarin Chinese"
];

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "LinguaLearn AI server is running!"
    });
});

app.post("/api/ai/chat", async (req, res) => {
    try {
        const { language, level, messages } = req.body;

        if (
            !supportedLanguages.includes(language) ||
            !level ||
            !Array.isArray(messages) ||
            messages.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation details."
            });
        }

        const latestMessage = messages[messages.length - 1];

        if (
            latestMessage.role !== "user" ||
            typeof latestMessage.text !== "string" ||
            !latestMessage.text.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid message."
            });
        }

        const chatHistory = messages.slice(-12).map(message => {
            if (
                !["user", "model"].includes(message.role) ||
                typeof message.text !== "string"
            ) {
                throw new Error("Invalid conversation message.");
            }

            return {
                role: message.role,
                parts: [{ text: message.text.slice(0, 1500) }]
            };
        });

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
                    Use ${language} naturally and include a brief English
                    translation when helpful, especially for beginners.

                    Do not give long grammar explanations unless asked.
                    Gently correct mistakes and briefly explain them.

                    Be warm, encouraging, and realistic.
                `
            }
        });

        if (!response.text) {
            throw new Error("Empty AI response.");
        }

        res.json({
            success: true,
            reply: response.text
        });

    } catch (error) {
        console.error("Demo AI error:", error);

        if (
            error.status === 429 ||
            error.message?.includes("RESOURCE_EXHAUSTED") ||
            error.message?.toLowerCase().includes("quota")
        ) {
            return res.status(429).json({
                success: false,
                message: "The AI tutor has reached its usage limit. Please try again later."
            });
        }

        res.status(500).json({
            success: false,
            message: "The AI tutor is temporarily unavailable."
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`LinguaLearn AI server running on port ${PORT}`);
});
