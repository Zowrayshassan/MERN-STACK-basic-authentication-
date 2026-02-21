  import cookieParser from "cookie-parser";
  import cors from "cors";
  import dotenv from "dotenv";
  import express from "express";
  import rateLimit from "express-rate-limit";
  import helmet from "helmet";
  import connectDB from "./config/database.js";
  import { protect } from "./middleware/auth.js";

  dotenv.config();

  import authRoutes from "./routes/authRoutes.js";

  const app = express();

  connectDB();

  app.use(helmet());

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests from this IP, please try again later.",
  });
  app.use(limiter);

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "http://localhost:3000",
      credentials: true,
    }),
  );

  app.use(cookieParser());
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.use("/api/auth", authRoutes);

  app.get("/api/health", (req, res) => {
    res.status(200).json({
      status: "OK",
      message: "Server is running",
      timestamp: new Date().toISOString(),
    });
  });

  app.post("/api/post", protect, (req, res) => {
    const text = req.body;
    const cookies = req.cookies;
    res.status(200).json({
      status: "OK",
      message: text,
      timestamp: new Date().toISOString(),
      cookies: cookies,
      user: req.user.name,
    });
  });

  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: process.env.NODE_ENV === "development" ? err.message : {},
    });
  });

  app.use("*", (req, res) => {
    res.status(404).json({
      success: false,
      message: "Route not found",
    });
  });

  export default app;
