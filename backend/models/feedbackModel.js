
const db = require("../config/db");

// Submit feedback
function submitFeedback(userId, message, callback) {
    const sql = `
        INSERT INTO feedback (user_id, message)
        VALUES (?, ?)
    `;

    db.query(sql, [userId, message], callback);
}

module.exports = {
    submitFeedback
};
