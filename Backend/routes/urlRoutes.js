import express from "express";
import { createShortUrl, getStats, redirectToUrl } from "../controllers/urlController.js";

const router = express.Router();

// Create short URL
router.post("/", createShortUrl);

// Stats
router.get("/stats/:code", getStats);

// Redirect
router.get("/:code", redirectToUrl);

export default router;
