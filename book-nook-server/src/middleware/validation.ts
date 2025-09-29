import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validation rules for creating products
export const validateCreateProduct = [
  body('name')
    .isString()
    .withMessage('Name must be a string')
    .isLength({ min: 3, max: 100 })
    .withMessage('Name must be between 3 and 100 characters')
    .trim(),
  
  body('description')
    .isString()
    .withMessage('Description must be a string')
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters')
    .trim(),
  
  body('price')
    .isFloat({ min: 0, max: 10000000 })
    .withMessage('Price must be a positive number not exceeding 10,000,000'),
  
  body('category')
    .isString()
    .withMessage('Category must be a string')
    .isIn(['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys', 'Other'])
    .withMessage('Category must be one of: Electronics, Clothing, Books, Home, Sports, Beauty, Toys, Other')
];

// Validation rules for updating products
export const validateUpdateProduct = [
  body('name')
    .optional()
    .isString()
    .withMessage('Name must be a string')
    .isLength({ min: 3, max: 100 })
    .withMessage('Name must be between 3 and 100 characters')
    .trim(),
  
  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string')
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters')
    .trim(),
  
  body('price')
    .optional()
    .isFloat({ min: 0, max: 10000000 })
    .withMessage('Price must be a positive number not exceeding 10,000,000'),
  
  body('category')
    .optional()
    .isString()
    .withMessage('Category must be a string')
    .isIn(['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys', 'Other'])
    .withMessage('Category must be one of: Electronics, Clothing, Books, Home, Sports, Beauty, Toys, Other')
];

// Validation rules for MongoDB ObjectId parameters
export const validateObjectId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid product ID format')
];

// Middleware to handle validation errors with proper TypeScript support
export const handleValidationErrors = (
  req: Request, 
  res: Response, 
  next: NextFunction
): void => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    // Format errors properly using discriminated union types
    const formattedErrors = errors.array().map(error => {
      // Use type guards to safely access properties
      switch (error.type) {
        case 'field':
          // FieldValidationError - has path, value, location, msg
          return {
            field: error.path,
            message: error.msg,
            value: error.value,
            location: error.location
          };
        case 'alternative':
          // AlternativeValidationError - has msg, nestedErrors
          return {
            field: 'unknown',
            message: error.msg,
            value: undefined,
            location: 'unknown'
          };
        case 'alternative_grouped':
          // GroupedAlternativeValidationError - has msg, nestedErrors
          return {
            field: 'unknown', 
            message: error.msg,
            value: undefined,
            location: 'unknown'
          };
        case 'unknown_fields':
          // UnknownFieldValidationError - has msg, fields
          return {
            field: 'unknown_fields',
            message: error.msg,
            value: undefined,
            location: 'unknown'
          };
        default:
          // Fallback for any other types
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
