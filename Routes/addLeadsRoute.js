const express = require('express');
const router = express.Router();
const authenticate = require('../Middleware/authMiddleware');
const addLeadsController = require('../Controllers/addLeadsController');
const clickingRateLimiter = require('../Controllers/clickRateLimiterController');

router.post('/add-lead', clickingRateLimiter, authenticate, addLeadsController.createLeadsController);
router.post('/get-leads', addLeadsController.getAllLeads);
// router.post('/get-leads', authenticate, addLeadsController.getAllLeads);
router.post('/update-lead', authenticate, addLeadsController.updateLeadController);
router.post('/update-lead-activity', authenticate, addLeadsController.updateLeadActivityTrackController);
router.post('/update-status', authenticate, addLeadsController.updateLeadStatusController);
router.post('/delete-lead', authenticate, addLeadsController.deleteLead);

// Route to get an image (authenticated)
// router.post('/image/:filename', authMiddleware, imageController.getImage);
router.get('/image/:filename', addLeadsController.getImage);

module.exports = router;