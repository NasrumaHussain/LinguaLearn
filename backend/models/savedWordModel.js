
const db = require("../config/db");

// Save a word
function saveWord(userId, wordId, callback) {
  const sql = `
    INSERT INTO saved_words (user_id, word_id)
    VALUES (?, ?)
  `;

  db.query(sql, [userId, wordId], callback);
}

// Get saved words
function getSavedWords(userId, callback) {
  const sql = `
    SELECT
      sw.saved_word_id,
      v.word_id,
      v.word,
      v.pronunciation,
      v.meaning,
      v.example_sentence,
      v.sentence_pronunciation,
      v.sentence_meaning
    FROM saved_words sw
    JOIN vocabulary v
      ON sw.word_id = v.word_id
    WHERE sw.user_id = ?
  `;

  db.query(sql, [userId], callback);
}

// Remove a saved word
function removeSavedWord(userId, wordId, callback) {
  const sql = `
    DELETE FROM saved_words
    WHERE user_id = ? AND word_id = ?
  `;

  db.query(sql, [userId, wordId], callback);
}

module.exports = {
  saveWord,
  getSavedWords,
  removeSavedWord
};
