import { Router } from 'express';
import healthCheck from './health-check.js';
import integratedAiRouter from './integrated-ai.js';
import currencyRouter from './currency.js';
import ordersRouter from './orders.js';
import productsRouter from './products.js';
import paypalRouter from './paypal.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/integrated-ai', integratedAiRouter);
    router.use('/currency', currencyRouter);
    router.use('/orders', ordersRouter);
    router.use('/products', productsRouter);
    router.use('/paypal', paypalRouter);

    return router;
};