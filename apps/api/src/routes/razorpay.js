import express from 'express';
import crypto from 'crypto';
import Razorpay from 'razorpay';

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Razorpay order
router.post('/create-order', async (req, res) => {
  const { amount_inr, order_id, customer_email, customer_phone } = req.body;

  // Validate required fields
  if (!amount_inr || !order_id) {
    return res.status(400).json({ error: 'amount_inr and order_id are required' });
  }

  // Convert amount to paise (1 INR = 100 paise)
  const amountInPaise = Math.round(amount_inr * 100);

  // Create Razorpay order
  const razorpayOrder = await razorpay.orders.create({
    amount: amountInPaise,
    currency: 'INR',
    receipt: order_id,
    notes: {
      customer_email: customer_email || '',
      customer_phone: customer_phone || '',
    },
  });

  res.json({
    razorpay_order_id: razorpayOrder.id,
    amount_inr: amount_inr,
    currency: 'INR',
    key_id: process.env.RAZORPAY_KEY_ID,
  });
});

// Verify payment signature
router.post('/verify-payment', async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  // Validate required fields
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'razorpay_order_id, razorpay_payment_id, and razorpay_signature are required' });
  }

  // Create signature hash
  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  // Verify signature
  if (expectedSignature !== razorpay_signature) {
    throw new Error('Payment verification failed');
  }

  res.json({
    success: true,
    payment_id: razorpay_payment_id,
  });
});

export default router;