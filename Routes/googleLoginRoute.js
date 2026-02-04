const express = require('express');
const router = express.Router();
const googleLoginController = require('../Controllers/googleLoginController');


router.post('/google-login', googleLoginController.googleLoginController);

module.exports = router;