
const languageModel = require("../models/languageModel");

// Get all available languages
function getLanguages(req, res) {
    languageModel.getAllLanguages((err, results) => {
        if (err) {
            console.error("Error fetching languages:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve languages."
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            languages: results
        });
    });
}

module.exports = {
    getLanguages
};
