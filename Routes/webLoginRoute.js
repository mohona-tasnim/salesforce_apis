const express = require('express');
const router = express.Router();
const path = require('path');

const { loginController } = require('../Controllers/loginController');

// 👉 login page দেখানোর route
router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/login.html'));
});

// 👉 form submit route
router.post('/login', express.urlencoded({ extended: true }), (req, res) => {
  // reuse your existing controller
  return loginController(req, res);
});

/*router.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/dashboard.html'));
});*/

module.exports = router;
