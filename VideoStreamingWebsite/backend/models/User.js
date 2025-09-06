import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed with bcrypt
  subscription: {
    type: String,
    enum: ["free", "premium"],
    default: "free",
  },
  watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Video" }],
  progress: [
    {
      videoId: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
      lastWatched: { type: Number, default: 0 },
    },
  ],
}, { timestamps: true });

export default mongoose.model("User", userSchema);
