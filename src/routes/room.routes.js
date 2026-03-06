const express = require("express");
const router = express.Router();

const {
  getAllRooms,
  getRoomById,
  createRoom
} = require("../controllers/room.controller");


// View all rooms
router.get("/", getAllRooms);

// Get room by ID
router.get("/:id", getRoomById);

// Create room
router.post("/create", createRoom);

module.exports = router;