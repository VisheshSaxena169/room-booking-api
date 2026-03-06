const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
{
  roomNumber: {
    type: Number,
    required: true,
    unique: true
  },

  type: {
    type: String,
    enum: ["Single", "Double", "Deluxe"],
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  capacity: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["ACTIVE", "INACTIVE"],
    default: "ACTIVE"
  }
},
{
  timestamps: true
});

module.exports = mongoose.model("Room", roomSchema);