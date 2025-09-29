"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../controllers/productController");
const validation_1 = require("../middleware/validation");
const rateLimiter_1 = require("../middleware/rateLimiter");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/', auth_1.requireAuth, rateLimiter_1.writeOperationsLimiter, validation_1.validateCreateProduct, validation_1.handleValidationErrors, productController_1.createProduct);
router.get('/', productController_1.getProducts);
router.get('/:id', validation_1.validateObjectId, validation_1.handleValidationErrors, productController_1.getProductById);
router.put('/:id', auth_1.requireAuth, rateLimiter_1.writeOperationsLimiter, validation_1.validateObjectId, validation_1.validateUpdateProduct, validation_1.handleValidationErrors, productController_1.updateProduct);
router.delete('/:id', auth_1.requireAuth, rateLimiter_1.writeOperationsLimiter, validation_1.validateObjectId, validation_1.handleValidationErrors, productController_1.deleteProduct);
exports.default = router;
//# sourceMappingURL=productRoutes.js.map