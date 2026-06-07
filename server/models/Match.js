import mongoose from "mongoose";

const MatchSchema = new mongoose.Schema({
  playerX: {
    type: String,
    required: true
  },
  playerO: {
    type: String,
    required: true
  },
  winner: {
    type: String,
    default: null // "X", "O", or null (for Draw)
  },
  mode: {
    type: String,
    default: "online" // "local", "ai", or "online"
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Match", MatchSchema);
