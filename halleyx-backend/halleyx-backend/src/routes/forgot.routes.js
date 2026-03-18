const express = require('express');
const router = express.Router();
const { forgotPassword, resetPassword } = require('../controllers/forgot.controller');

router.post('/forgot-password', forgotPassword);    // POST /api/auth/forgot-password
router.post('/reset-password/:token', resetPassword); // POST /api/auth/reset-password/:token

module.exports = router;