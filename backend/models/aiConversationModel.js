
const db = require("../config/db");

// Find a user's conversation for a language
function getConversation(userId, language, callback) {
    const sql = `
        SELECT conversation_id
        FROM ai_conversations
        WHERE user_id = ? AND language = ?
    `;

    db.query(sql, [userId, language], callback);
}

// Create a new conversation
function createConversation(userId, language, callback) {
    const sql = `
        INSERT INTO ai_conversations (user_id, language)
        VALUES (?, ?)
    `;

    db.query(sql, [userId, language], callback);
}

// Get all messages in a conversation
function getMessages(conversationId, callback) {
    const sql = `
        SELECT message_id, role, message_text, created_at
        FROM ai_messages
        WHERE conversation_id = ?
        ORDER BY created_at ASC, message_id ASC
    `;

    db.query(sql, [conversationId], callback);
}

// Save a message
function saveMessage(conversationId, role, messageText, callback) {
    const sql = `
        INSERT INTO ai_messages (conversation_id, role, message_text)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [conversationId, role, messageText], callback);
}

// Delete a user's conversation for a selected language
function deleteConversation(userId, language, callback) {
    const sql = `
        DELETE FROM ai_conversations
        WHERE user_id = ? AND language = ?
    `;

    db.query(sql, [userId, language], callback);
}

module.exports = {
    getConversation,
    createConversation,
    getMessages,
    saveMessage,
    deleteConversation
};
