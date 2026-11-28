const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");
const authMiddleware = require("../middleware/authMiddleware");

// Protect the dashboard route
router.use(authMiddleware);

// Get dashboard data
router.get("/", dashboardController.getDashboard);

module.exports = router;