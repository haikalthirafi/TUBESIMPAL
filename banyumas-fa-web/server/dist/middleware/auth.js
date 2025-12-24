"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAdmin = exports.verifyToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
const verifyToken = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth)
        return res.status(401).json({ message: 'No token provided' });
    const token = auth.split(' ')[1];
    try {
        const data = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = data;
        next();
    }
    catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
};
exports.verifyToken = verifyToken;
const requireAdmin = (req, res, next) => {
    if (!req.user)
        return res.status(401).json({ message: 'Not authenticated' });
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: 'Forbidden: admin only' });
    next();
};
exports.requireAdmin = requireAdmin;
