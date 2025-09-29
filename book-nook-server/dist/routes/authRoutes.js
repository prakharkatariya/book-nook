"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/register', authController_1.register);
router.post('/login', authController_1.login);
router.post('/', auth_1.requireAuth);
router.put('/:id', auth_1.requireAuth);
router.delete('/:id', auth_1.requireAuth);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map