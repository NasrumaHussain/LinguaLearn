
const db = require("../config/db");

// Find a user by email
function findUserByEmail(email, callback) {
    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], callback);
}

// Create a new user
function createUser(fullName, email, passwordHash, callback) {
    const sql = `
        INSERT INTO users (full_name, email, password_hash)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [fullName, email, passwordHash], callback);
}

// Get user profile
function getUserById(userId, callback) {
    const sql = `
        SELECT user_id, full_name, email
        FROM users
        WHERE user_id = ?
    `;

    db.query(sql, [userId], callback);
}

// Update user profile
function updateUserProfile(userId, fullName, email, callback) {
    const sql = `
        UPDATE users
        SET full_name = ?, email = ?
        WHERE user_id = ?
    `;

    db.query(sql, [fullName, email, userId], callback);
}

// Update user password
function updateUserPassword(userId, passwordHash, callback) {
    const sql = `
        UPDATE users
        SET password_hash = ?
        WHERE user_id = ?
    `;

    db.query(sql, [passwordHash, userId], callback);
}

function getUserByIdWithPassword(userId, callback) {
    const sql = `
        SELECT user_id, full_name, email, password_hash
        FROM users
        WHERE user_id = ?
    `;

    db.query(sql, [userId], callback);
}

module.exports = {
    findUserByEmail,
    createUser,
    getUserById,
    updateUserProfile,
    updateUserPassword,
    getUserByIdWithPassword
};
