import Url from "../models/Url.js";
import generateCode from "../utils/generateCode.js";

// 📌 Create Short URL
export const createShortUrl = async (req, res, next) => {
  try {
    const { url, validity = 30, shortcode } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    let code = shortcode || generateCode();

    // Check for duplicate shortcode
    const existing = await Url.findOne({ shortCode: code });
    if (existing) {
      return res.status(400).json({ message: "Shortcode already taken" });
    }

    const expiry = new Date(Date.now() + validity * 60 * 1000);

    const newUrl = await Url.create({
      originalUrl: url,
      shortCode: code,
      expiry,
    });

    res.status(201).json({
      shortLink: `http://localhost:${process.env.PORT || 5000}/${newUrl.shortCode}`,
      expiry: newUrl.expiry,
    });
  } catch (err) {
    next(err);
  }
};

// 📌 Redirect to Original URL
export const redirectToUrl = async (req, res, next) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortCode: code });

    if (!url) {
      return res.status(404).json({ message: "Short URL not found" });
    }

    if (new Date() > url.expiry) {
      return res.status(410).json({ message: "Short URL expired" });
    }

    // Log the click
    url.clicks.push({
      referrer: req.get("referer") || "Direct",
      location: req.ip || "Unknown",
    });

    await url.save();

    res.redirect(url.originalUrl);
  } catch (err) {
    next(err);
  }
};

// 📌 Get Stats
export const getStats = async (req, res, next) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortCode: code });

    if (!url) {
      return res.status(404).json({ message: "Short URL not found" });
    }

    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      createdAt: url.createdAt,
      expiry: url.expiry,
      totalClicks: url.clicks.length,
      clicks: url.clicks,
    });
  } catch (err) {
    next(err);
  }
};
