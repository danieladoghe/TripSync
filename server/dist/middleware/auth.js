"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const requireAuth = (req, res, next) => {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    if (!token)
        return res.status(401).json({ message: "Missing token" });
    try {
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.jwt);
        req.userId = payload.sub;
        next();
    }
    catch {
        return res.status(401).json({ message: "Invalid token" });
    }
};
exports.requireAuth = requireAuth;
