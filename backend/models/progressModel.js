
const db = require("../config/db");

// Get a user's lesson progress
function getUserProgress(userId, callback) {
  const sql = `
    SELECT
      progress_id,
      lesson_id,
      is_completed,
      completed_at
    FROM user_progress
    WHERE user_id = ?
  `;

  db.query(sql, [userId], callback);
}

// Update lesson progress
function setLessonProgress(userId, lessonId, isCompleted, callback) {
  const checkSql = `
    SELECT progress_id
    FROM user_progress
    WHERE user_id = ? AND lesson_id = ?
  `;

  db.query(checkSql, [userId, lessonId], (error, results) => {
    if (error) {
      return callback(error);
    }

    if (results.length > 0) {
      const updateSql = `
        UPDATE user_progress
        SET is_completed = ?,
            completed_at = IF(?, CURRENT_TIMESTAMP, NULL)
        WHERE user_id = ? AND lesson_id = ?
      `;

      return db.query(
        updateSql,
        [isCompleted, isCompleted, userId, lessonId],
        callback
      );
    }

    const insertSql = `
      INSERT INTO user_progress
        (user_id, lesson_id, is_completed, completed_at)
      VALUES (?, ?, ?, IF(?, CURRENT_TIMESTAMP, NULL))
    `;

    db.query(
      insertSql,
      [userId, lessonId, isCompleted, isCompleted],
      callback
    );
  });
}

module.exports = {
  getUserProgress,
  setLessonProgress
};
