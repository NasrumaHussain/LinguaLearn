const dashboardModel = require("../models/dashboardModel");

// Get dashboard statistics and recent quizzes
function getDashboard(req, res) {
  const userId = req.user.userId;

  dashboardModel.getDashboardStats(userId, (error, stats) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to retrieve dashboard statistics."
      });
    }

    dashboardModel.getRecentQuizResults(userId, (error, recentQuizzes) => {
      if (error) {
        return res.status(500).json({
          message: "Unable to retrieve recent quiz results."
        });
      }

      res.status(200).json({
        statistics: stats[0],
        recentQuizzes
      });
    });
  });
}

module.exports = {
  getDashboard
};