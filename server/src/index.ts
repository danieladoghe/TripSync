import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db";
import { env } from "./config/env";

import authRoutes from "./routes/auth";
import profileRoutes from "./routes/profile";
import tripRoutes from "./routes/trips";
import taskRoutes from "./routes/tasks";
import mediaRoutes from "./routes/media";
import orgRoutes from "./routes/org";

const app = express();
if (process.env.NODE_ENV !== "production") {
  app.use(cors());
} else {
  const allowedOrigins = new Set([
    env.corsOrigin,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ]);
  const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const isLocalhost = /^http:\/\/(localhost|127\.0\.0\.1)(:\\d+)?$/.test(origin);
      const isLan = /^http:\/\/(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)\d+\.\d+(?::\\d+)?$/.test(origin);
      if (allowedOrigins.has(origin) || isLocalhost || isLan) return callback(null, true);
      return callback(new Error("CORS blocked"));
    },
  };
  app.use(cors(corsOptions));
}
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/org", orgRoutes);

app.get("/api/health", (_, res) => res.json({ ok: true }));

connectDB(env.mongo).then(() => {
  app.listen(env.port, () => console.log(`🚀 API on :${env.port}`));
});