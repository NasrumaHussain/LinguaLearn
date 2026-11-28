
const feedbackModel = require("../models/feedbackModel");

function submitFeedback(req, res) {
    const userId = req.user.userId;
    const { message } = req.body;

    if (!message || !message.trim()) {
        return res.status(400).json({
            message: "Feedback cannot be empty."
        });
    }

    feedbackModel.submitFeedback(userId, message.trim(), (error, result) => {
        if (error) {
            return res.status(500).json({
                message: "Unable to submit feedback."
            });
        }

        res.status(201).json({
            message: "Thank you! Your feedback has been received.",
            feedbackId: result.insertId
        });
    });
}

module.exports = {
    submitFeedback
};
