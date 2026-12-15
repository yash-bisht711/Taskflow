import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import auth from "./routes/auth.js";
import tasks from "./routes/tasks.js";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errors.js";
const app = express();
app.use(helmet());

const defaultOrigins = [
  "https://taskflow-delta-hazel.vercel.app",
  "http://localhost:5173",
];
const configuredOrigins = [process.env.CLIENT_URL, process.env.CORS_ORIGINS]
  .flatMap((value) => (value || "").split(","))
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) => new URL(origin).origin);
const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      const error = new Error("Origin is not allowed by CORS.");
      error.statusCode = 403;
      return callback(error);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api",(_req,_res,next)=>{
  connectDB().then(()=>next()).catch(next);
});
const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});
const apiLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});
app.get("/api/health", (_req, res) =>
  res.json({ success: true, database: "connected", message: "TaskFlow API is running!" }),
);
app.use("/api/auth", authLimit, auth);
app.use("/api/tasks", apiLimit, tasks);
app.use(notFound);
app.use(errorHandler);
export default app;
