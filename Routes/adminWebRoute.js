console.log('✅ adminWebRoute loaded');
const express = require('express');
const router = express.Router();
const path = require('path');
/*const { loginController } = require('../Controllers/loginController');

router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/login.html'));
});

router.post('/login', express.urlencoded({ extended: true }), (req, res) => {
  return loginController(req, res);
});*/

// ✅ THIS WAS MISSING
router.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/dashboard.html'));
});
router.get('/dashboard', (req, res) => {
  res.send('DASHBOARD ROUTE WORKING');
});


module.exports = router;

