import express from "express";
import { v4 as uuid } from "uuid";

const router = express.Router();

/**
 * Create a room ID
 */
router.post("/create-room", (req, res) => {
  const roomId = uuid().slice(0, 6).toUpperCase(); // short unique ID
  res.json({ roomId });
});

/**
 * Check if a room exists
 */
router.get("/check-room/:roomId", (req, res) => {
  const { roomId } = req.params;

  // In-memory room check → later move to DB or Redis
  const exists = global.rooms && global.rooms[roomId];

  res.json({ exists: !!exists });
});

export default router;
