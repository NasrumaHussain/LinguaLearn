const db = require("../config/db");

// Get sentences for a language
function getSentencesByLanguage(languageId, callback) {
  const sql = `
    SELECT
      sentence_id,
      language_id,
      category,
      sentence,
      pronunciation,
      meaning
    FROM sentences
    WHERE language_id = ?
    ORDER BY category, sentence_id
  `;

  db.query(sql, [languageId], callback);
}

module.exports = {
  getSentencesByLanguage
};