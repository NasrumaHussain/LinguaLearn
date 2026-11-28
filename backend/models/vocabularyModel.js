
const db = require("../config/db");

// Get vocabulary for a specific lesson
function getVocabularyByLesson(lessonId, callback) {
    const sql = `
        SELECT
            word_id,
            lesson_id,
            word,
            pronunciation,
            meaning,
            example_sentence,
            sentence_pronunciation,
            sentence_meaning
        FROM vocabulary
        WHERE lesson_id = ?
        ORDER BY word_id
    `;

    db.query(sql, [lessonId], callback);
}

module.exports = {
    getVocabularyByLesson
};
