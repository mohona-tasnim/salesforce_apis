const express = require('express');
const router = express.Router();

const productController = require('../Controllers/productController');
const productPaginationController = require('../Controllers/productPaginationController');
const clickingRateLimiter = require('../Controllers/clickRateLimiterController');

// Insert product
// router.post('/addProduct', productController.createProduct); // , imageController.upload.single('image')
router.post('/insertProduct', productController.insertProduct);

router.get('/getAllProducts', clickingRateLimiter, productController.getAllProducts);
router.get('/getAllProductItems', clickingRateLimiter, productController.getAllProductItems);

router.get('/getProducts', productPaginationController.getProductsWithPagination);

router.get('/getLimitedProducts', productPaginationController.getLimitedProducts);

module.exports = router;
