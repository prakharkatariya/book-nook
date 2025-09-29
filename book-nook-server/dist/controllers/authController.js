"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = require("../models/User");
const jwt_1 = require("../utils/jwt");
const SALT_ROUNDS = 10;
const register = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required' });
        }
        const exists = await User_1.User.findOne({ username });
        if (exists)
            return res.status(409).json({ success: false, message: 'Username already taken' });
        const passwordHash = await bcryptjs_1.default.hash(password, SALT_ROUNDS);
        const user = await User_1.User.create({ username, passwordHash });
        return res.status(201).json({
            success: true,
            message: 'User registered',
            data: { id: user._id, username: user.name }
        });
    }
    catch (e) {
        return res.status(500).json({ success: false, message: 'Internal error', error: e.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required' });
        }
        const user = await User_1.User.findOne({ username });
        if (!user)
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        const ok = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!ok)
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        const token = (0, jwt_1.signAccessToken)({ sub: String(user._id), username: user.name });
        return res.status(200).json({
            success: true,
            message: 'Logged in',
            data: { token, user: { id: user._id, username: user?.name || "" } }
        });
    }
    catch (e) {
        return res.status(500).json({ success: false, message: 'Internal error', error: e.message });
    }
};
exports.login = login;
//# sourceMappingURL=authController.js.map