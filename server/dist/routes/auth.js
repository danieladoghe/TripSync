"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const env_1 = require("../config/env");
const router = (0, express_1.Router)();
router.post("/register", async (req, res) => {
    const { email, password, handle, displayName } = req.body;
    const exists = await User_1.default.findOne({ $or: [{ email }, { handle: handle?.toLowerCase() }] });
    if (exists)
        return res.status(400).json({ message: "Email or handle already in use" });
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const user = await User_1.default.create({
        email,
        passwordHash,
        handle: handle.toLowerCase(),
        displayName
    });
    const token = jsonwebtoken_1.default.sign({ sub: user._id.toString() }, env_1.env.jwt, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, handle: user.handle, displayName: user.displayName } });
});
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User_1.default.findOne({ email });
    if (!user)
        return res.status(400).json({ message: "Invalid credentials" });
    const ok = await bcryptjs_1.default.compare(password, user.passwordHash);
    if (!ok)
        return res.status(400).json({ message: "Invalid credentials" });
    const token = jsonwebtoken_1.default.sign({ sub: user._id.toString() }, env_1.env.jwt, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, handle: user.handle, displayName: user.displayName } });
});
exports.default = router;
