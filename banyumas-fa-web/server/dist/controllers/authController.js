"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.me = exports.login = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
// Minimal in-memory users (replace with DB in production)
const users = [
    { id: 1, username: 'admin', passwordHash: bcryptjs_1.default.hashSync('adminpass', 8), role: 'admin' },
    { id: 2, username: 'user', passwordHash: bcryptjs_1.default.hashSync('userpass', 8), role: 'user' }
];
const login = (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        return res.status(400).json({ message: 'Username and password required' });
    const user = users.find(u => u.username === username);
    if (!user)
        return res.status(401).json({ message: 'Invalid credentials' });
    const valid = bcryptjs_1.default.compareSync(password, user.passwordHash);
    if (!valid)
        return res.status(401).json({ message: 'Invalid credentials' });
    const token = jsonwebtoken_1.default.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
};
exports.login = login;
const me = (req, res) => {
    const auth = req.headers.authorization;
    if (!auth)
        return res.status(401).json({ message: 'No token provided' });
    const token = auth.split(' ')[1];
    try {
        const data = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        res.json({ user: data });
    }
    catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
};
exports.me = me;
