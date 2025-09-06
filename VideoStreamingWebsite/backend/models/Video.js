import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  url: { type: String, required: true },
  thumbnail: String,
  isPremium: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Video", videoSchema);
