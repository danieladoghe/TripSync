"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
exports.env = {
    port: parseInt(process.env.PORT || "4000", 10),
    mongo: process.env.MONGO_URI || "mongodb://localhost:27017/trip_planner",
    jwt: process.env.JWT_SECRET || "dev-secret",
    corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
};
