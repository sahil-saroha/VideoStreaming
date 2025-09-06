import express from "express";
import Video from "../models/Video.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Upload new video (dummy admin functionality)
router.post("/upload", authMiddleware, async (req, res) => {
  try {
    const { title, description, url, thumbnail, isPremium } = req.body;
    const video = await Video.create({ title, description, url, thumbnail, isPremium });
    res.status(201).json(video);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all videos
router.get("/", async (req, res) => {
  const videos = await Video.find();
  res.json(videos);
});

// Get single video
router.get("/:id", async (req, res) => {
  const video = await Video.findById(req.params.id);
  res.json(video);
});

export default router;
