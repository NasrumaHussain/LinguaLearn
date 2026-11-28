
const db = require("../config/db");

// Get lessons for a specific language
function getLessonsByLanguage(languageId, callback) {
    const sql = `
        SELECT
            lesson_id,
            language_id,
            lesson_title,
            lesson_number,
            description,
            difficulty_level
        FROM lessons
        WHERE language_id = ?
        ORDER BY lesson_number
    `;

    db.query(sql, [languageId], callback);
}

module.exports = {
    getLessonsByLanguage
};
