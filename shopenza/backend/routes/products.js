import express from 'express';
import { listProducts, getProductBySlug, createProduct } from '../controllers/productController.js';
const router = express.Router();
router.get('/', listProducts);
router.post('/', createProduct);
router.get('/:slug', getProductBySlug);
export default router;
