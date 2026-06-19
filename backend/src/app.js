import express from "express";
import cors from "cors";
import applicationRouter from "./routes/application.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// Enable CORS
app.use(cors());

// Parse incoming JSON payloads
app.use(express.json());

// Set up Router Prefix
app.use("/applications", applicationRouter);

// Global Error Handler Middleware
app.use(errorHandler);

export default app;
