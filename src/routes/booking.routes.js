const express = require("express");
const router = express.Router();

const {
  checkAvailability,
  bookRoom
} = require("../controllers/booking.controller");


// Check room availability
router.get("/availability", checkAvailability);


// Book room
router.post("/book", bookRoom);


module.exports = router;