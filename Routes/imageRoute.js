const express = require('express');
const router = express.Router();
const imageController = require('../Controllers/imageController');
// const authMiddleware = require('../Middleware/authMiddleware');

// Route to upload an image (authenticated)
// router.post('/upload/image', authMiddleware, imageController.uploadImage);
router.post('/upload/image', imageController.uploadImage);

// Route to get an image (authenticated)
// router.post('/image/:filename', authMiddleware, imageController.getImage);
router.get('/product_image/:filename', imageController.getSingleProductImage);

// Route to get all images (authenticated)
// router.post('/images', authMiddleware, imageController.getAllImages);
router.get('/product_images', imageController.getAllProductImages);
router.get('/getAllCategoryImages', imageController.getAllCategoryImages);

// Route to get an image from category (authenticated)
router.get('/getCategoryImage/:filename', imageController.getCategoryImage);

module.exports = router;
