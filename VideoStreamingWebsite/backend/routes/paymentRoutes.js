import express from "express";
const router = express.Router();

router.post("/subscribe", (req, res) => {
  res.json({ message: "Payment API coming soon" });
});

export default router;
