
const lessonModel = require("../models/lessonModel");

// Get lessons for a selected language
function getLessons(req, res) {
    const languageId = Number(req.params.languageId);

    // Validate language ID
    if (!Number.isInteger(languageId) || languageId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid language ID."
        });
    }

    lessonModel.getLessonsByLanguage(languageId, (err, results) => {
        if (err) {
            console.error("Error fetching lessons:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve lessons."
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            lessons: results
        });
    });
}

module.exports = {
    getLessons
};
