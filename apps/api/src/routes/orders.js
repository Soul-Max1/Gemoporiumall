import express from 'express';
import pb from '../utils/pocketbaseClient.js';

const router = express.Router();

// Create a new order
router.post('/', async (req, res) => {
  const {
    userId,
    products,
    totalPrice,
    currency,
    shippingAddress,
    billingAddress,
    paymentMethod,
    paypalTransactionId,
  } = req.body;

  // Validate required fields
  if (!userId || !products || !totalPrice || !currency) {
    return res.status(400).json({ error: 'userId, products, totalPrice, and currency are required' });
  }

  if (!Array.isArray(products) || products.length === 0) {
    return res.status(400).json({ error: 'products must be a non-empty array' });
  }

  // Generate order number
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  // Create order record in PocketBase
  const orderData = {
    user_id: userId,
    order_number: orderNumber,
    products: JSON.stringify(products),
    total_price: totalPrice,
    currency: currency,
    shipping_address: JSON.stringify(shippingAddress || {}),
    billing_address: JSON.stringify(billingAddress || {}),
    payment_method: paymentMethod || 'unknown',
    payment_status: 'completed',
    order_status: 'pending',
    paypal_transaction_id: paypalTransactionId || null,
  };

  const order = await pb.collection('orders').create(orderData);

  res.json({
    orderId: order.id,
    orderNumber: order.order_number,
    status: order.order_status,
  });
});

// Confirm order after payment
router.post('/confirm', async (req, res) => {
  const { order_id, payment_id } = req.body;

  // Validate required fields
  if (!order_id || !payment_id) {
    return res.status(400).json({ error: 'order_id and payment_id are required' });
  }

  // Update order status in PocketBase
  const updatedOrder = await pb.collection('orders').update(order_id, {
    order_status: 'confirmed',
    payment_status: 'completed',
  });

  res.json({
    order_id: updatedOrder.id,
    status: updatedOrder.order_status,
  });
});

export default router;