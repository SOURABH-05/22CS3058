import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, unique: true, required: true },
  expiry: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
  clicks: [
    {
      timestamp: { type: Date, default: Date.now },
      referrer: { type: String },
      location: { type: String }
    }
  ]
});

export default mongoose.model("Url", urlSchema);
