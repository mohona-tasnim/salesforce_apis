const express = require('express');
const router = express.Router();

const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');

router.get('/dashboard-test', authMiddleware, adminMiddleware, (req, res) => {
    res.json({
        result: 'Success',
        message: 'Admin dashboard working 🎉',
        admin: {
            name: req.user.xfullname,
            role: req.user.role
        }
    });
});

module.exports = router;
