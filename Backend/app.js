import express from "express";
import cors from "cors";
import logger from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import urlRoutes from "./routes/urlRoutes.js";

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(logger);

// Routes
app.use("/shorturls", urlRoutes);

// Error handler
app.use(errorHandler);

export default app;
