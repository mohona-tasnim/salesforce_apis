const express = require('express');
const router = express.Router();
const authenticate = require('../Middleware/authMiddleware');
const performanceController = require('../Controllers/performanceController');

router.post('/set-performance', performanceController.createPerformanceController);
router.post('/update-performance', performanceController.updatePerformanceController);
router.get('/get-performance/:xsalesmanid', performanceController.getPerformanceBySalesmanId);

module.exports = router;