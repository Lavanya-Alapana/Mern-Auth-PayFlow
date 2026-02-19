const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middlewares/auth');

// All payment routes require authentication
router.use(auth);

// Create order
router.post('/create-order', paymentController.createOrder);

// Verify payment
router.post('/verify', paymentController.verifyPayment);

// Get payment history
router.get('/history', paymentController.getPaymentHistory);

// Get single payment details
router.get('/:orderId', paymentController.getPaymentDetails);

module.exports = router;
