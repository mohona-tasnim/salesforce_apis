const express = require('express');
const router = express.Router();
const registrationController = require('../Controllers/registrationController');
const clickingRateLimiter = require('../Controllers/clickRateLimiterController');

router.post('/registration', clickingRateLimiter, registrationController.registrationController);

module.exports = router;