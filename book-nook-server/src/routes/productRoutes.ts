import { Router } from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from '../controllers/productController';
import {
  validateCreateProduct,
  validateUpdateProduct,
  validateObjectId,
  handleValidationErrors
} from '../middleware/validation';
import {
  writeOperationsLimiter,
} from '../middleware/rateLimiter';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post(
  '/',
  requireAuth,
  writeOperationsLimiter,
  validateCreateProduct,
  handleValidationErrors,
  createProduct
);

router.get('/', getProducts);

router.get('/:id', validateObjectId, handleValidationErrors, getProductById);

router.put(
  '/:id',
  requireAuth,
  writeOperationsLimiter,
  validateObjectId,
  validateUpdateProduct,
  handleValidationErrors,
  updateProduct
);

router.delete(
  '/:id',
  requireAuth,
  writeOperationsLimiter,
  validateObjectId,
  handleValidationErrors,
  deleteProduct
);

export default router;
