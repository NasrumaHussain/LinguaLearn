
const progressModel = require("../models/progressModel");

// Get lesson progress
function getUserProgress(req, res) {
  const userId = req.user.userId;

  progressModel.getUserProgress(userId, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to retrieve lesson progress."
      });
    }

    res.status(200).json(results);
  });
}

// Update lesson progress
function setLessonProgress(req, res) {
  const userId = req.user.userId;
  const { lessonId, isCompleted } = req.body;

  if (!lessonId || !Number.isInteger(lessonId) || lessonId < 1) {
    return res.status(400).json({
      message: "A valid lesson ID is required."
    });
  }

  if (typeof isCompleted !== "boolean") {
    return res.status(400).json({
      message: "isCompleted must be true or false."
    });
  }

  progressModel.setLessonProgress(
    userId,
    lessonId,
    isCompleted ? 1 : 0,
    (error) => {
      if (error) {
        return res.status(500).json({
          message: "Unable to update lesson progress."
        });
      }

      res.status(200).json({
        message: "Lesson progress updated successfully."
      });
    }
  );
}

module.exports = {
  getUserProgress,
  setLessonProgress
};
