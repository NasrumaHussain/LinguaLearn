
const vocabularyModel = require("../models/vocabularyModel");

// Get vocabulary for a selected lesson
function getVocabulary(req, res) {
    const lessonId = Number(req.params.lessonId);

    // Validate lesson ID
    if (!Number.isInteger(lessonId) || lessonId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid lesson ID."
        });
    }

    vocabularyModel.getVocabularyByLesson(lessonId, (err, results) => {
        if (err) {
            console.error("Error fetching vocabulary:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve vocabulary."
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            vocabulary: results
        });
    });
}

module.exports = {
    getVocabulary
};
