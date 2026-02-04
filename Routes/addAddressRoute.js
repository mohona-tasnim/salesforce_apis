const express = require('express');
const router = express.Router();
const authenticate = require('../Middleware/authMiddleware');
const addressController = require('../Controllers/addAddressController');

// Apply authentication middleware to all routes
// router.use(authenticate);

// CREATE Address
router.post('/addAndUpdateAddress', authenticate, addressController.createAndUpdateAddress);

// READ Address by ID
router.post('/getAddress', authenticate, addressController.getAddress);
// router.post('/getAddress/:user_id', authenticate, addressController.getAddressById);

/* // READ All Addresses
// router.post('/getAllAddress', authenticate, addressController.getAllAddresses);
// UPDATE Address by ID
router.post('/updateAddresse/:id', authenticate, addressController.updateAddressById);

// DELETE Address by ID
router.post('/deleteAddress', authenticate, addressController.deleteAddressById); 
// router.post('/deleteAddress/:user_id', authenticate, addressController.deleteAddressById); */

module.exports = router;
