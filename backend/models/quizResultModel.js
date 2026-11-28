
const db = require("../config/db");

// Save a quiz result
function saveQuizResult(userId, lessonId, quizType, score, totalQuestions, callback) {
  const sql = `
    INSERT INTO quiz_results
      (user_id, lesson_id, quiz_type, score, total_questions)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [userId, lessonId, quizType, score, totalQuestions],
    callback
  );
}

// Get a user's quiz history
function getQuizResults(userId, callback) {
  const sql = `
    SELECT
      result_id,
      lesson_id,
      quiz_type,
      score,
      total_questions,
      attempted_at
    FROM quiz_results
    WHERE user_id = ?
    ORDER BY attempted_at DESC
  `;

  db.query(sql, [userId], callback);
}

// Get the best score for each lesson
function getBestLessonScores(userId, callback) {
  const sql = `
    SELECT
      lesson_id,
      MAX(score) AS best_score,
      MAX(total_questions) AS total_questions
    FROM quiz_results
    WHERE user_id = ? AND quiz_type = 'Lesson'
    GROUP BY lesson_id
  `;

  db.query(sql, [userId], callback);
}

module.exports = {
  saveQuizResult,
  getQuizResults,
  getBestLessonScores
};
