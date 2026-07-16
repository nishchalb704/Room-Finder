// server.js
// This is the main entry point of the RoomFinder backend server.

const express = require("express");
const path = require("path");

// Import our room-related routes (kept in a separate file for clean structure)
const roomRoutes = require("./routes/roomRoutes");

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON request bodies (needed for POST/PUT requests)
app.use(express.json());

// Serve all static frontend files (HTML, CSS, JS) from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// All room-related API routes will start with /rooms
// Example: GET /rooms, POST /rooms, DELETE /rooms/:id
app.use("/rooms", roomRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`RoomFinder server is running at http://localhost:${PORT}`);
});
