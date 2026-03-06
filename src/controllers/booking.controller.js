const Booking = require("../models/booking.model");
const Room = require("../models/room.model");
const mongoose = require("mongoose");

// Check room availability
exports.checkAvailability = async (req, res) => {
  try {

    const { checkInDate, checkOutDate } = req.query;

    const bookings = await Booking.find({
      checkInDate: { $lte: new Date(checkOutDate) },
      checkOutDate: { $gte: new Date(checkInDate) }
    });

    const bookedRoomIds = bookings.map(booking => booking.roomId);

    const availableRooms = await Room.find({
      _id: { $nin: bookedRoomIds }
    });

    res.status(200).json({
      success: true,
      availableRooms
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error checking availability",
      error: error.message
    });

  }
};



// Book a room



exports.bookRoom = async (req, res) => {

  const session = await mongoose.startSession();
  session.startTransaction();

  try {

    const { roomId, checkInDate, checkOutDate } = req.body;

    // Validate dates
    if (new Date(checkInDate) >= new Date(checkOutDate)) {
      return res.status(400).json({
        success: false,
        message: "Check-out must be after check-in"
      });
    }

    // Check overlapping bookings inside transaction
    const existingBooking = await Booking.findOne({
      roomId,
      checkInDate: { $lt: new Date(checkOutDate) },
      checkOutDate: { $gt: new Date(checkInDate) }
    }).session(session);

    if (existingBooking) {
      await session.abortTransaction();
      session.endSession();

      return res.status(400).json({
        success: false,
        message: "Room already booked for selected dates"
      });
    }

    // Create booking
    const booking = await Booking.create([{
      userId: req.user.id,
      roomId,
      checkInDate,
      checkOutDate
    }], { session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      success: true,
      message: "Room booked successfully",
      booking: booking[0]
    });

  } catch (error) {

    await session.abortTransaction();
    session.endSession();

    res.status(500).json({
      success: false,
      message: "Booking failed",
      error: error.message
    });

  }
};