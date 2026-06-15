import express from 'express';
import logger from '../utils/logger.js';

const router = express.Router();

// In-memory cache with 1-hour TTL
const cache = new Map();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour in milliseconds

const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  // Remove expired cache
  cache.delete(key);
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
};

const DEFAULT_RESPONSE = {
  currency: 'USD',
  country: 'US',
  source: 'default',
};

// Supported currencies for conversion
const SUPPORTED_CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'CAD', 'AUD', 'JPY', 'CNY', 'SGD', 'HKD', 'MXN', 'BRL', 'ZAR'];

// Get current exchange rates for all supported currencies relative to INR
router.get('/rates', async (req, res) => {
  const cacheKey = 'exchange-rates-inr';
  
  // Check cache first
  const cachedData = getCachedData(cacheKey);
  if (cachedData) {
    logger.debug('Cache hit for exchange rates');
    return res.json(cachedData);
  }

  try {
    // Fetch exchange rates from exchangerate-api.com (free tier, no key required)
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/INR');

    if (!response.ok) {
      throw new Error(`Exchange rate API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Filter to only supported currencies
    const rates = {};
    SUPPORTED_CURRENCIES.forEach((currency) => {
      if (data.rates[currency] !== undefined) {
        rates[currency] = parseFloat(data.rates[currency].toFixed(2));
      }
    });

    const result = {
      rates: rates,
      timestamp: Date.now(),
    };

    // Cache the result
    setCachedData(cacheKey, result);

    res.json(result);
  } catch (error) {
    logger.error(`Exchange rates fetch error: ${error.message}`);
    throw error;
  }
});

// Detect user's country and currency based on IP
router.get('/detect', async (req, res) => {
  const clientIp = req.query.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  if (!clientIp) {
    logger.warn('Unable to determine client IP address');
    return res.json(DEFAULT_RESPONSE);
  }

  // Check cache first
  const cachedData = getCachedData(clientIp);
  if (cachedData) {
    logger.debug(`Cache hit for IP: ${clientIp}`);
    return res.json(cachedData);
  }

  try {
    // Use ipapi.co free API (no key required, higher rate limits)
    const response = await fetch(`https://ipapi.co/${clientIp}/json/`);

    if (!response.ok) {
      logger.warn(`IP geolocation API error: ${response.status} ${response.statusText}`);
      // Return default response instead of throwing
      return res.json(DEFAULT_RESPONSE);
    }

    const data = await response.json();

    const result = {
      currency: data.currency || 'USD',
      country: data.country_code || 'US',
      source: 'geolocation',
    };

    // Cache the result
    setCachedData(clientIp, result);

    res.json(result);
  } catch (error) {
    logger.error(`Geolocation API fetch error: ${error.message}`);
    // Return default response on any error
    res.json(DEFAULT_RESPONSE);
  }
});

// Convert currency using real-time exchange rates
router.get('/convert', async (req, res) => {
  const { amount, fromCurrency, toCurrency } = req.query;

  if (!amount || !fromCurrency || !toCurrency) {
    return res.status(400).json({ error: 'amount, fromCurrency, and toCurrency are required' });
  }

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    return res.status(400).json({ error: 'amount must be a positive number' });
  }

  // Check cache for exchange rates
  const cacheKey = `exchange-${fromCurrency}`;
  let data = getCachedData(cacheKey);

  if (!data) {
    // Use exchangerate-api.com free tier (no key required for basic requests)
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);

    if (!response.ok) {
      throw new Error(`Exchange rate API error: ${response.status} ${response.statusText}`);
    }

    data = await response.json();
    // Cache exchange rates
    setCachedData(cacheKey, data);
  }

  if (!data.rates || !data.rates[toCurrency]) {
    throw new Error(`Currency ${toCurrency} not found in exchange rates`);
  }

  const rate = data.rates[toCurrency];
  const convertedAmount = parseFloat((numAmount * rate).toFixed(2));

  res.json({
    originalAmount: numAmount,
    fromCurrency: fromCurrency,
    toCurrency: toCurrency,
    convertedAmount: convertedAmount,
    rate: rate,
  });
});

export default router;