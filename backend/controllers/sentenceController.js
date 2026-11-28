const sentenceModel = require("../models/sentenceModel");

// Get sentences by language
function getSentencesByLanguage(req, res) {
  const languageId = Number(req.params.languageId);

  if (!Number.isInteger(languageId) || languageId < 1) {
    return res.status(400).json({
      message: "Invalid language ID."
    });
  }

  sentenceModel.getSentencesByLanguage(
    languageId,
    (error, results) => {
      if (error) {
        return res.status(500).json({
          message: "Unable to retrieve sentences."
        });
      }

      res.status(200).json(results);
    }
  );
}

module.exports = {
  getSentencesByLanguage
};