import express from 'express';
import pb from '../utils/pocketbaseClient.js';

const router = express.Router();

// Search products by name and description
router.get('/search', async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'query parameter is required' });
  }

  // Search in PocketBase products collection
  const products = await pb.collection('products').getFullList({
    filter: `name ~ "${query}" || description ~ "${query}"`,
  });

  res.json(products);
});

// Get product recommendations based on user history
router.get('/recommendations', async (req, res) => {
  const { userId, limit = 5 } = req.query;

  if (!userId) {
    return res.status(400).json({ error: 'userId parameter is required' });
  }

  const numLimit = Math.min(parseInt(limit) || 5, 50);

  try {
    // Try to fetch user's order history
    const orders = await pb.collection('orders').getFullList({
      filter: `user_id = "${userId}"`,
      sort: '-created',
      limit: 10,
    });

    // Extract product categories from orders
    const categories = new Set();
    const gemstones = new Set();

    orders.forEach((order) => {
      try {
        const products = JSON.parse(order.products || '[]');
        products.forEach((product) => {
          if (product.category) categories.add(product.category);
          if (product.gemstone) gemstones.add(product.gemstone);
        });
      } catch (e) {
        // Skip parsing errors
      }
    });

    // Build filter for similar products
    let filter = '';
    const filterParts = [];

    if (categories.size > 0) {
      const categoryFilter = Array.from(categories)
        .map((cat) => `category = "${cat}"`)
        .join(' || ');
      filterParts.push(`(${categoryFilter})`);
    }

    if (gemstones.size > 0) {
      const gemstoneFilter = Array.from(gemstones)
        .map((gem) => `gemstone ~ "${gem}"`)
        .join(' || ');
      filterParts.push(`(${gemstoneFilter})`);
    }

    if (filterParts.length > 0) {
      filter = filterParts.join(' || ');
    }

    // If no history, return popular products
    if (!filter) {
      const products = await pb.collection('products').getFullList({
        sort: '-popularity',
        limit: numLimit,
      });
      return res.json(products);
    }

    // Fetch recommended products
    const recommendations = await pb.collection('products').getFullList({
      filter: filter,
      limit: numLimit * 2, // Get more to filter duplicates
    });

    // Remove duplicates and limit
    const uniqueProducts = Array.from(
      new Map(recommendations.map((p) => [p.id, p])).values()
    ).slice(0, numLimit);

    res.json(uniqueProducts);
  } catch (error) {
    // If error fetching history, return popular products
    const products = await pb.collection('products').getFullList({
      sort: '-popularity',
      limit: numLimit,
    });
    res.json(products);
  }
});

export default router;