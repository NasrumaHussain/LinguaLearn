
const savedWordModel = require("../models/savedWordModel");

// Save a word
function saveWord(req, res) {
  const userId = req.user.userId;
  const { wordId } = req.body;

  if (!wordId) {
    return res.status(400).json({
      message: "Word ID is required."
    });
  }

  savedWordModel.saveWord(userId, wordId, (error, result) => {
    if (error) {
      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "This word is already saved."
        });
      }

      return res.status(500).json({
        message: "Unable to save word."
      });
    }

    res.status(201).json({
      message: "Word saved successfully.",
      savedWordId: result.insertId
    });
  });
}

// Get saved words
function getSavedWords(req, res) {
  const userId = req.user.userId;

  savedWordModel.getSavedWords(userId, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to retrieve saved words."
      });
    }

    res.status(200).json(results);
  });
}

// Remove a saved word
function removeSavedWord(req, res) {
  const userId = req.user.userId;
  const { wordId } = req.params;

  savedWordModel.removeSavedWord(userId, wordId, (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to remove saved word."
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Saved word not found."
      });
    }

    res.status(200).json({
      message: "Word removed successfully."
    });
  });
}

module.exports = {
  saveWord,
  getSavedWords,
  removeSavedWord
};
