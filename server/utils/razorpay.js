const Razorpay = require('razorpay');

/**
 * Initialize Razorpay instance
 */
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * Create Razorpay order
 * @param {number} amount - Amount in paise
 * @param {string} orderId - Order ID
 * @returns {Promise} - Order details
 */
const createRazorpayOrder = async (amount, orderId) => {
  try {
    const options = {
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: orderId,
    };
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    throw error;
  }
};

/**
 * Verify payment signature
 * @param {string} orderId - Razorpay order ID
 * @param {string} paymentId - Razorpay payment ID
 * @param {string} signature - Payment signature
 * @returns {boolean} - Verification result
 */
const verifyPaymentSignature = (orderId, paymentId, signature) => {
  const crypto = require('crypto');
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
  hmac.update(orderId + '|' + paymentId);
  const generated_signature = hmac.digest('hex');
  return generated_signature === signature;
};

module.exports = {
  razorpay,
  createRazorpayOrder,
  verifyPaymentSignature,
};
