"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleValidationErrors = exports.validateObjectId = exports.validateUpdateProduct = exports.validateCreateProduct = void 0;
const express_validator_1 = require("express-validator");
exports.validateCreateProduct = [
    (0, express_validator_1.body)('name')
        .isString()
        .withMessage('Name must be a string')
        .isLength({ min: 3, max: 100 })
        .withMessage('Name must be between 3 and 100 characters')
        .trim(),
    (0, express_validator_1.body)('description')
        .isString()
        .withMessage('Description must be a string')
        .isLength({ min: 10, max: 500 })
        .withMessage('Description must be between 10 and 500 characters')
        .trim(),
    (0, express_validator_1.body)('price')
        .isFloat({ min: 0, max: 10000000 })
        .withMessage('Price must be a positive number not exceeding 10,000,000'),
    (0, express_validator_1.body)('category')
        .isString()
        .withMessage('Category must be a string')
        .isIn(['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys', 'Other'])
        .withMessage('Category must be one of: Electronics, Clothing, Books, Home, Sports, Beauty, Toys, Other')
];
exports.validateUpdateProduct = [
    (0, express_validator_1.body)('name')
        .optional()
        .isString()
        .withMessage('Name must be a string')
        .isLength({ min: 3, max: 100 })
        .withMessage('Name must be between 3 and 100 characters')
        .trim(),
    (0, express_validator_1.body)('description')
        .optional()
        .isString()
        .withMessage('Description must be a string')
        .isLength({ min: 10, max: 500 })
        .withMessage('Description must be between 10 and 500 characters')
        .trim(),
    (0, express_validator_1.body)('price')
        .optional()
        .isFloat({ min: 0, max: 10000000 })
        .withMessage('Price must be a positive number not exceeding 10,000,000'),
    (0, express_validator_1.body)('category')
        .optional()
        .isString()
        .withMessage('Category must be a string')
        .isIn(['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys', 'Other'])
        .withMessage('Category must be one of: Electronics, Clothing, Books, Home, Sports, Beauty, Toys, Other')
];
exports.validateObjectId = [
    (0, express_validator_1.param)('id')
        .isMongoId()
        .withMessage('Invalid product ID format')
];
const handleValidationErrors = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map(error => {
            switch (error.type) {
                case 'field':
                    return {
                        field: error.path,
                        message: error.msg,
                        value: error.value,
                        location: error.location
                    };
                case 'alternative':
                    return {
                        field: 'unknown',
                        message: error.msg,
                        value: undefined,
                        location: 'unknown'
                    };
                case 'alternative_grouped':
                    return {
                        field: 'unknown',
                        message: error.msg,
                        value: undefined,
                        location: 'unknown'
                    };
                case 'unknown_fields':
                    return {
                        field: 'unknown_fields',
                        message: error.msg,
                        value: undefined,
                        location: 'unknown'
                    };
                default:
                    return {
                        field: 'unknown',
                        message: 'Unknown validation error',
                        value: undefined,
                        location: 'unknown'
                    };
            }
        });
        res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: formattedErrors
        });
        return;
    }
    next();
};
exports.handleValidationErrors = handleValidationErrors;
//# sourceMappingURL=validation.js.map