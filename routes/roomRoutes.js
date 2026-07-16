// routes/roomRoutes.js
// This file contains all the API routes related to rooms.
// It reads and writes data to rooms.json instead of using a real database.

const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Path to our JSON "database" file (one level up from routes folder)
const roomsFilePath = path.join(__dirname, "..", "rooms.json");

// ---------- Helper Functions ----------

// Reads all rooms from rooms.json and returns them as a JS array
function readRoomsFromFile() {
  const data = fs.readFileSync(roomsFilePath, "utf8");
  return JSON.parse(data);
}

// Writes the given rooms array back into rooms.json
function writeRoomsToFile(rooms) {
  fs.writeFileSync(roomsFilePath, JSON.stringify(rooms, null, 2));
}

// ---------- ROUTES ----------

// GET /rooms
// Returns the full list of rooms
router.get("/", (req, res) => {
  try {
    const rooms = readRoomsFromFile();
    res.json(rooms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to read rooms data." });
  }
});

// GET /rooms/search?city=Hyderabad
// Returns rooms that match the given city (case-insensitive)
// NOTE: This route must be defined BEFORE "/:id" so Express doesn't treat
// "search" as an id parameter.
router.get("/search", (req, res) => {
  try {
    const city = req.query.city || "";
    const rooms = readRoomsFromFile();

    const filteredRooms = rooms.filter((room) =>
      room.city.toLowerCase().includes(city.toLowerCase())
    );

    res.json(filteredRooms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to search rooms." });
  }
});

// GET /rooms/:id
// Returns a single room by id (used by the Update Room page to pre-fill the form)
router.get("/:id", (req, res) => {
  try {
    const rooms = readRoomsFromFile();
    const room = rooms.find((r) => r.id === parseInt(req.params.id));

    if (!room) {
      return res.status(404).json({ message: "Room not found." });
    }

    res.json(room);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch room." });
  }
});

// POST /rooms
// Adds a new room to rooms.json
router.post("/", (req, res) => {
  try {
    const rooms = readRoomsFromFile();

    // Generate a new unique id (simple approach: max existing id + 1)
    const newId =
      rooms.length > 0 ? Math.max(...rooms.map((r) => r.id)) + 1 : 1;

    const newRoom = {
      id: newId,
      city: req.body.city,
      owner: req.body.owner,
      phone: req.body.phone,
      rent: req.body.rent,
      bedrooms: req.body.bedrooms,
      area: req.body.area,
      availableFrom: req.body.availableFrom,
      availableTo: req.body.availableTo,
      description: req.body.description,
    };

    rooms.push(newRoom);
    writeRoomsToFile(rooms);

    res.status(201).json(newRoom);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add room." });
  }
});

// PUT /rooms/:id
// Updates an existing room's details
router.put("/:id", (req, res) => {
  try {
    const rooms = readRoomsFromFile();
    const roomId = parseInt(req.params.id);

    const roomIndex = rooms.findIndex((r) => r.id === roomId);

    if (roomIndex === -1) {
      return res.status(404).json({ message: "Room not found." });
    }

    // Merge existing room data with the updated fields from the request body
    const updatedRoom = {
      ...rooms[roomIndex],
      ...req.body,
      id: roomId, // make sure id never changes
    };

    rooms[roomIndex] = updatedRoom;
    writeRoomsToFile(rooms);

    res.json(updatedRoom);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update room." });
  }
});

// DELETE /rooms/:id
// Removes a room from rooms.json
router.delete("/:id", (req, res) => {
  try {
    const rooms = readRoomsFromFile();
    const roomId = parseInt(req.params.id);

    const updatedRooms = rooms.filter((r) => r.id !== roomId);

    if (updatedRooms.length === rooms.length) {
      return res.status(404).json({ message: "Room not found." });
    }

    writeRoomsToFile(updatedRooms);
    res.json({ message: "Room deleted successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete room." });
  }
});

module.exports = router;
