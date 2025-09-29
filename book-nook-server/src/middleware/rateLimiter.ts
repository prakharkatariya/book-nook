import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';

// General API rate limiter
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP address',
    message: 'Please try again after 15 minutes',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    // Safe access to resetTime with proper type checking
    const resetTime = req.rateLimit?.resetTime;
    const retryAfter = resetTime ? Math.round(resetTime.getTime() / 1000) : 900; // Default to 15 mins
    
    res.status(429).json({
      success: false,
      error: 'Rate limit exceeded',
      message: 'Too many requests from this IP, please try again later',
      retryAfter
    });
  }
});

// Stricter rate limiter for write operations (POST, PUT, DELETE)
export const writeOperationsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // Limit each IP to 50 write operations per windowMs
  message: {
    error: 'Too many write operations from this IP address',
    message: 'Please try again after 15 minutes',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req: Request) => {
    // Only apply to POST, PUT, DELETE methods
    return !['POST', 'PUT', 'DELETE'].includes(req.method);
  },
  handler: (req: Request, res: Response) => {
    const resetTime = req.rateLimit?.resetTime;
    const retryAfter = resetTime ? Math.round(resetTime.getTime() / 1000) : 900;
    
    res.status(429).json({
      success: false,
      error: 'Write operation rate limit exceeded',
      message: 'Too many write operations from this IP, please try again later',
      retryAfter
    });
  }
});

// Create operation specific limiter
export const createProductLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // Limit each IP to 20 product creations per hour
  message: {
    error: 'Too many product creations from this IP address',
    message: 'Please try again after 1 hour',
    retryAfter: '1 hour'
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    const resetTime = req.rateLimit?.resetTime;
    const retryAfter = resetTime ? Math.round(resetTime.getTime() / 1000) : 3600; // Default to 1 hour
    
    res.status(429).json({
      success: false,
      error: 'Product creation rate limit exceeded',
      message: 'Too many product creations from this IP, please try again later',
      retryAfter
    });
  }
});
