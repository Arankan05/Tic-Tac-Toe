import express from "express";
import Match from "../models/Match.js";

const router = express.Router();

// GET last 10 match results
router.get("/", async (req, res) => {
  try {
    const matches = await Match.find()
      .sort({ timestamp: -1 })
      .limit(10);
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch match history: " + err.message });
  }
});

// POST save a new match result
router.post("/", async (req, res) => {
  try {
    const { playerX, playerO, winner, mode } = req.body;
    const newMatch = new Match({ playerX, playerO, winner, mode });
    await newMatch.save();
    res.status(201).json(newMatch);
  } catch (err) {
    res.status(400).json({ error: "Failed to save match result: " + err.message });
  }
});

export default router;
