const db = require("../config/db");

// Get a user's learning statistics
function getDashboardStats(userId, callback) {
  const sql = `
    SELECT
      (SELECT COUNT(*)
       FROM user_progress
       WHERE user_id = ? AND is_completed = 1
      ) AS completed_lessons,

      (SELECT COUNT(*)
       FROM quiz_results
       WHERE user_id = ?
      ) AS total_quizzes,

      (SELECT ROUND(
        AVG(score * 100.0 / total_questions), 1
       )
       FROM quiz_results
       WHERE user_id = ?
      ) AS average_quiz_score
  `;

  db.query(sql, [userId, userId, userId], callback);
}

// Get a user's recent quiz results
function getRecentQuizResults(userId, callback) {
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
    LIMIT 5
  `;

  db.query(sql, [userId], callback);
}

module.exports = {
  getDashboardStats,
  getRecentQuizResults
};