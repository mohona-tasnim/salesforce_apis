const express = require('express');
const router = express.Router();

const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');

const {
  dashboardData
} = require('../Controllers/adminDashboardController');

// 🔐 Only Admin
router.get('/dashboard-data',  dashboardData);

module.exports = router;
