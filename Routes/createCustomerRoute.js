const express = require('express');
const router = express.Router();
const createCustomerController = require('../Controllers/createCustomerController');
const authMiddleware = require('../Middleware/authMiddleware');

router.post('/create-customer', authMiddleware, createCustomerController.createCustomerController);
router.get('/all-customer', createCustomerController.getAllCustomersController);
router.post('/customer-list', createCustomerController.getAllCustomersControllerBySalesmanId);
// router.post('/customer-list', authMiddleware, createCustomerController.getAllCustomersControllerBySalesmanId);
router.post('/update-customer', authMiddleware, createCustomerController.updateCustomerInformation);
router.post('/delete-customer', authMiddleware, createCustomerController.deleteCustomerById);

module.exports = router;