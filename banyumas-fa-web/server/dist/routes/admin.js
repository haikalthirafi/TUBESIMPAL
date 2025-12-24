"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Protected admin test route
router.get('/', auth_1.verifyToken, auth_1.requireAdmin, (req, res) => {
    res.json({ message: 'Admin route accessible' });
});
exports.default = router;
