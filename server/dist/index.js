"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const db_1 = require("./config/db");
const env_1 = require("./config/env");
const auth_1 = __importDefault(require("./routes/auth"));
const profile_1 = __importDefault(require("./routes/profile"));
const trips_1 = __importDefault(require("./routes/trips"));
const tasks_1 = __importDefault(require("./routes/tasks"));
const media_1 = __importDefault(require("./routes/media"));
const org_1 = __importDefault(require("./routes/org"));
const app = (0, express_1.default)();
if (process.env.NODE_ENV !== "production") {
    app.use((0, cors_1.default)());
}
else {
    const allowedOrigins = new Set([
        env_1.env.corsOrigin,
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]);
    const corsOptions = {
        origin: (origin, callback) => {
            if (!origin)
                return callback(null, true);
            const isLocalhost = /^http:\/\/(localhost|127\.0\.0\.1)(:\\d+)?$/.test(origin);
            const isLan = /^http:\/\/(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)\d+\.\d+(?::\\d+)?$/.test(origin);
            if (allowedOrigins.has(origin) || isLocalhost || isLan)
                return callback(null, true);
            return callback(new Error("CORS blocked"));
        },
    };
    app.use((0, cors_1.default)(corsOptions));
}
app.use(express_1.default.json());
app.use((0, morgan_1.default)("dev"));
app.use("/api/auth", auth_1.default);
app.use("/api/profile", profile_1.default);
app.use("/api/trips", trips_1.default);
app.use("/api/tasks", tasks_1.default);
app.use("/api/media", media_1.default);
app.use("/api/org", org_1.default);
app.get("/api/health", (_, res) => res.json({ ok: true }));
(0, db_1.connectDB)(env_1.env.mongo).then(() => {
    app.listen(env_1.env.port, () => console.log(`🚀 API on :${env_1.env.port}`));
});
