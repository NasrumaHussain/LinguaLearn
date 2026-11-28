
const db = require("../config/db");

// Get all languages from the database
function getAllLanguages(callback) {
    const sql = `
        SELECT
            language_id,
            language_name,
            native_name,
            language_code
        FROM languages
        ORDER BY language_id
    `;

    db.query(sql, callback);
}

module.exports = {
    getAllLanguages
};
