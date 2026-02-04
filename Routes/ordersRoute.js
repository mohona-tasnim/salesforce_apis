// routes.js
const express = require('express');
const ordersMstController = require('../Controllers/orderMasterController');
const ordersDtController = require('../Controllers/orderDetailsController');
const authenticate = require('../Middleware/authMiddleware');

const router = express.Router();

// Apply authentication middleware to all routes
// router.use(authenticate);

// Routes for orders_mst
router.get('/orders', ordersMstController.getOrders);
router.post('/getOrdersByCustomer', authenticate, ordersMstController.getOrdersByCustomer);
router.post('/createOrders', ordersMstController.createOrder);
router.put('/orders/:id', ordersMstController.updateOrder);
router.delete('/orders/:id', ordersMstController.deleteOrder);

// Routes for orders_dt
router.post('/order-details', authenticate, ordersDtController.getAllOrdersBySalesman);

module.exports = router;
