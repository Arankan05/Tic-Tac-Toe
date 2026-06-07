/* global process */
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import matchRoutes from "./routes/matchRoutes.js";
import socketHandler from "./socket/socketHandler.js";

// Load Environment Variables
dotenv.config();

const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/cyber-tictactoe";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/matches", matchRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", serverTime: new Date() });
});

// Setup HTTP & WebSocket Server
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", // Allow all origins for dev simplicity
    methods: ["GET", "POST"]
  }
});

// Connect WebSocket Handlers
socketHandler(io);

// Connect MongoDB Database & Listen
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully");
    httpServer.listen(PORT, () => {
      console.log(`Express WebSocket Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed:", err.message);
    console.log("Starting server in server-only/offline-db mode...");
    // Fallback to run without DB if connection fails
    httpServer.listen(PORT, () => {
      console.log(`Express WebSocket Server running on port ${PORT} (MongoDB Offline)`);
    });
  });
