const Payment = require('../models/Payment');

// Create mock order
exports.createOrder = async (req, res) => {
  try {
    const { amount, plan } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!amount || !plan) {
      return res.status(400).json({ 
        success: false, 
        message: 'Amount and plan are required' 
      });
    }

    // Validate plan
    const validPlans = ['Basic', 'Pro', 'Enterprise'];
    if (!validPlans.includes(plan)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid plan selected' 
      });
    }

    // Generate mock order ID
    const orderId = `mock_order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create payment record in database
    const payment = new Payment({
      userId,
      orderId,
      amount,
      plan,
      status: 'created'
    });

    await payment.save();

    // Return mock order details
    res.status(200).json({
      success: true,
      order: {
        orderId,
        amount,
        currency: 'INR',
        plan,
        status: 'created',
        key: 'rzp_test_mock_key' // Mock Razorpay key
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create order',
      error: error.message 
    });
  }
};

// Verify mock payment
exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentId, signature } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!orderId || !paymentId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Order ID and Payment ID are required' 
      });
    }

    // Find payment record
    const payment = await Payment.findOne({ orderId, userId });

    if (!payment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Payment record not found' 
      });
    }

    // Mock signature verification (in real scenario, verify with Razorpay)
    const isValidSignature = signature && signature.startsWith('mock_signature_');

    if (isValidSignature) {
      // Update payment status
      payment.status = 'success';
      payment.paymentId = paymentId;
      payment.signature = signature;
      await payment.save();

      res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
        payment: {
          orderId: payment.orderId,
          paymentId: payment.paymentId,
          amount: payment.amount,
          plan: payment.plan,
          status: payment.status
        }
      });
    } else {
      // Payment verification failed
      payment.status = 'failed';
      await payment.save();

      res.status(400).json({
        success: false,
        message: 'Payment verification failed'
      });
    }
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to verify payment',
      error: error.message 
    });
  }
};

// Get payment history
exports.getPaymentHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const payments = await Payment.find({ userId })
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch payment history',
      error: error.message 
    });
  }
};

// Get single payment details
exports.getPaymentDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;

    const payment = await Payment.findOne({ orderId, userId });

    if (!payment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Payment not found' 
      });
    }

    res.status(200).json({
      success: true,
      payment
    });
  } catch (error) {
    console.error('Get payment details error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch payment details',
      error: error.message 
    });
  }
};
