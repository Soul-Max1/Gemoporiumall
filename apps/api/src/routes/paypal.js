import express from 'express';
import paypal from 'paypal-rest-sdk';
import logger from '../utils/logger.js';

const router = express.Router();

// Configure PayPal SDK
paypal.configure({
  mode: process.env.PAYPAL_MODE || 'sandbox',
  client_id: process.env.PAYPAL_CLIENT_ID,
  client_secret: process.env.PAYPAL_CLIENT_SECRET,
});

// Create PayPal checkout
router.post('/create-checkout', async (req, res) => {
  const { amount, productName, successUrl, cancelUrl } = req.body;

  // Validate required fields
  if (!amount || !productName || !successUrl || !cancelUrl) {
    return res.status(400).json({
      error: 'amount, productName, successUrl, and cancelUrl are required',
    });
  }

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    return res.status(400).json({ error: 'amount must be a positive number' });
  }

  // Create payment object
  const payment = {
    intent: 'sale',
    payer: {
      payment_method: 'paypal',
    },
    redirect_urls: {
      return_url: successUrl,
      cancel_url: cancelUrl,
    },
    transactions: [
      {
        amount: {
          total: numAmount.toFixed(2),
          currency: 'USD',
          details: {
            subtotal: numAmount.toFixed(2),
          },
        },
        description: productName,
        item_list: {
          items: [
            {
              name: productName,
              sku: 'sku-' + Date.now(),
              price: numAmount.toFixed(2),
              currency: 'USD',
              quantity: 1,
            },
          ],
        },
      },
    ],
  };

  // Execute payment creation
  const paymentPromise = new Promise((resolve, reject) => {
    paypal.payment.create(payment, (error, payment) => {
      if (error) {
        reject(error);
      } else {
        resolve(payment);
      }
    });
  });

  const createdPayment = await paymentPromise;

  // Find approval URL
  const approvalUrl = createdPayment.links.find(
    (link) => link.rel === 'approval_url'
  );

  if (!approvalUrl) {
    throw new Error('PayPal approval URL not found in response');
  }

  res.json({
    transactionId: createdPayment.id,
    status: createdPayment.state,
    approvalUrl: approvalUrl.href,
  });
});

// Verify PayPal transaction
router.get('/verify/:transactionId', async (req, res) => {
  const { transactionId } = req.params;

  if (!transactionId) {
    return res.status(400).json({ error: 'transactionId parameter is required' });
  }

  // Retrieve payment details
  const paymentPromise = new Promise((resolve, reject) => {
    paypal.payment.get(transactionId, (error, payment) => {
      if (error) {
        reject(error);
      } else {
        resolve(payment);
      }
    });
  });

  const payment = await paymentPromise;

  res.json({
    id: payment.id,
    state: payment.state,
    amount: payment.transactions[0]?.amount?.total,
    currency: payment.transactions[0]?.amount?.currency,
    email: payment.payer?.email,
  });
});

export default router;