import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoSanitize from "@exortek/express-mongo-sanitize";
import "./config/env.js";

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// Prevent Mongo Injection
app.use(
  mongoSanitize({
    replaceWith: "_",
  }),
);

// Body parser
app.use(express.json());

// Cookies
app.use(cookieParser());

// Rate limit
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
});

app.use("/api", limiter);

export default app;
