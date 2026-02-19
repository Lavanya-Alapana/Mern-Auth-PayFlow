const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/auth');

// Get user profile (protected route)
router.get('/profile', authMiddleware, userController.getProfile);

// Update user profile (protected route)
router.put('/profile', authMiddleware, userController.updateProfile);

module.exports = router;
