"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProductLimiter = exports.writeOperationsLimiter = exports.generalLimiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
exports.generalLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        error: 'Too many requests from this IP address',
        message: 'Please try again after 15 minutes',
        retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        const resetTime = req.rateLimit?.resetTime;
        const retryAfter = resetTime ? Math.round(resetTime.getTime() / 1000) : 900;
        res.status(429).json({
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests from this IP, please try again later',
            retryAfter
        });
    }
});
exports.writeOperationsLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 50,
    message: {
        error: 'Too many write operations from this IP address',
        message: 'Please try again after 15 minutes',
        retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => {
        return !['POST', 'PUT', 'DELETE'].includes(req.method);
    },
    handler: (req, res) => {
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
exports.createProductLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 60 * 1000,
    max: 20,
    message: {
        error: 'Too many product creations from this IP address',
        message: 'Please try again after 1 hour',
        retryAfter: '1 hour'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        const resetTime = req.rateLimit?.resetTime;
        const retryAfter = resetTime ? Math.round(resetTime.getTime() / 1000) : 3600;
        res.status(429).json({
            success: false,
            error: 'Product creation rate limit exceeded',
            message: 'Too many product creations from this IP, please try again later',
            retryAfter
        });
    }
});
//# sourceMappingURL=rateLimiter.js.map