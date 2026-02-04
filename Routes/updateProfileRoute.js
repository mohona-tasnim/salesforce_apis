const express = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/authMiddleware');
const updatePasswordController = require('../Controllers/updateProfileController');

router.post('/update-password',  authMiddleware, updatePasswordController.updatePasswordController);
// router.post('/', updatePasswordController.updatePasswordController);

router.post('/update-profile',  authMiddleware, updatePasswordController.updateProfileController);

module.exports = router;
