"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = void 0;
const jwt_1 = require("../utils/jwt");
const requireAuth = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
        res.status(401).json({ success: false, message: 'Missing or invalid Authorization header' });
        return;
    }
    const token = auth.split(' ')[1];
    const payload = (0, jwt_1.verifyAccessToken)(token);
    if (!payload) {
        res.status(401).json({ success: false, message: 'Invalid or expired token' });
        return;
    }
    req.user = { sub: payload.sub, username: payload.username };
    next();
    return;
};
exports.requireAuth = requireAuth;
//# sourceMappingURL=auth.js.map