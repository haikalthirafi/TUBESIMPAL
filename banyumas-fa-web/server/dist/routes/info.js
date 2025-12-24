"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
// Route to get general information about the Banyumas Football Association
router.get('/', (req, res) => {
    res.json({
        name: "Banyumas Football Association",
        established: 1990,
        location: "Banyumas, Indonesia",
        description: "The Banyumas Football Association is dedicated to promoting and developing football in the Banyumas region."
    });
});
exports.default = router;
