const Room = require("../models/room.model");


// Get all rooms
exports.getAllRooms = async (req, res) => {
  try {

    const rooms = await Room.find({ status: "ACTIVE" });

    res.status(200).json({
      success: true,
      data: rooms
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error fetching rooms",
      error: error.message
    });

  }
};



// Get single room
exports.getRoomById = async (req, res) => {

  try {

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found"
      });
    }

    res.status(200).json({
      success: true,
      data: room
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error fetching room",
      error: error.message
    });

  }
};




// Add new room
exports.createRoom = async (req, res) => {

  try {

    const room = await Room.create(req.body);

    res.status(201).json({
      success: true,
      message: "Room created successfully",
      data: room
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error creating room",
      error: error.message
    });

  }
};