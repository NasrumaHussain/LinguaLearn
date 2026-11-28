require("dotenv").config();
const express = require("express");
const cors = require("cors");

require("./config/db");

const app = express();

const languageRoutes = require("./routes/languageRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const vocabularyRoutes = require("./routes/vocabularyRoutes");
const authRoutes = require("./routes/authRoutes");
const savedWordRoutes = require("./routes/savedWordRoutes");
const progressRoutes = require("./routes/progressRoutes");
const quizResultRoutes = require("./routes/quizResultRoutes");
const sentenceRoutes = require("./routes/sentenceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const aiRoutes = require("./routes/aiRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const userRoutes = require("./routes/userRoutes");

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/languages", languageRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/vocabulary", vocabularyRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/saved-words", savedWordRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quiz-results", quizResultRoutes);
app.use("/api/sentences", sentenceRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/users", userRoutes);

// Health-check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "LinguaLearn backend is running!"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`LinguaLearn server running on port ${PORT}`);
    console.log("Backend location:", __dirname);
});
