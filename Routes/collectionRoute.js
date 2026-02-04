const express = require('express');
const router = express.Router();
const collectionController = require('../Controllers/collectionController');
const authMiddleware = require('../Middleware/authMiddleware');

router.post('/getAllCollection', authMiddleware, collectionController.getCreditCollections);
router.post('/createCollection', authMiddleware, collectionController.genareteCreditCollection);

module.exports = router;