const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// register is optional - use only once to create initial admin
router.post('/register', register);
router.post('/login', login);

module.exports = router;
