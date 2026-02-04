const express = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/authMiddleware');
const itemPaginationController = require('../Controllers/itemPaginationController');

router.post('/products', authMiddleware, itemPaginationController.itemPaginationController);

module.exports = router;