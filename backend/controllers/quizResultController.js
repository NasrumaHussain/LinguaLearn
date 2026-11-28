
const quizResultModel = require("../models/quizResultModel");

// Save a quiz result
function saveQuizResult(req, res) {
  const userId = req.user.userId;
  const { lessonId, quizType, score, totalQuestions } = req.body;

  if (!["Lesson", "Mixed Practice"].includes(quizType)) {
    return res.status(400).json({
      message: "Invalid quiz type."
    });
  }

  if (
    !Number.isInteger(score) ||
    !Number.isInteger(totalQuestions) ||
    totalQuestions < 1 ||
    score < 0 ||
    score > totalQuestions
  ) {
    return res.status(400).json({
      message: "Invalid quiz score."
    });
  }

  if (
    quizType === "Lesson" &&
    (!Number.isInteger(lessonId) || lessonId < 1)
  ) {
    return res.status(400).json({
      message: "A valid lesson ID is required for lesson quizzes."
    });
  }

  if (quizType === "Mixed Practice" && lessonId != null) {
    return res.status(400).json({
      message: "Mixed Practice must not have a lesson ID."
    });
  }

  quizResultModel.saveQuizResult(
    userId,
    quizType === "Lesson" ? lessonId : null,
    quizType,
    score,
    totalQuestions,
    (error, result) => {
      if (error) {
        return res.status(500).json({
          message: "Unable to save quiz result."
        });
      }

      res.status(201).json({
        message: "Quiz result saved successfully.",
        resultId: result.insertId
      });
    }
  );
}

// Get quiz history
function getQuizResults(req, res) {
  const userId = req.user.userId;

  quizResultModel.getQuizResults(userId, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to retrieve quiz results."
      });
    }

    res.status(200).json(results);
  });
}

// Get best lesson scores
function getBestLessonScores(req, res) {
  const userId = req.user.userId;

  quizResultModel.getBestLessonScores(userId, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to retrieve best scores."
      });
    }

    res.status(200).json(results);
  });
}

module.exports = {
  saveQuizResult,
  getQuizResults,
  getBestLessonScores
};
