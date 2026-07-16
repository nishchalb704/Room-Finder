// script.js - Handles the homepage: fetching, displaying, searching, and deleting rooms

const roomsContainer = document.getElementById("roomsContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

// Runs a single room object into an HTML card string
function createRoomCard(room) {
  return `
    <div class="room-card">
      <h3>${room.city}</h3>
      <p class="rent">₹${room.rent} / month</p>
      <p><strong>Bedrooms:</strong> ${room.bedrooms}</p>
      <p><strong>Area:</strong> ${room.area}</p>
      <p><strong>Available:</strong> ${room.availableFrom} to ${room.availableTo}</p>
      <p><strong>Owner:</strong> ${room.owner}</p>
      <p><strong>Phone:</strong> ${room.phone}</p>
      <p>${room.description}</p>

      <div class="card-actions">
        <button class="btn btn-edit" onclick="editRoom(${room.id})">Edit</button>
        <button class="btn btn-delete" onclick="deleteRoom(${room.id})">Delete</button>
      </div>
    </div>
  `;
}

// Renders a list of rooms into the page
function renderRooms(rooms) {
  if (rooms.length === 0) {
    roomsContainer.innerHTML = `<p class="no-results">No rooms found. Try a different city.</p>`;
    return;
  }

  roomsContainer.innerHTML = rooms.map(createRoomCard).join("");
}

// Fetches all rooms from the backend and displays them
async function loadAllRooms() {
  try {
    const response = await fetch("/rooms");
    const rooms = await response.json();
    renderRooms(rooms);
  } catch (err) {
    console.error("Error loading rooms:", err);
    roomsContainer.innerHTML = `<p class="no-results">Failed to load rooms. Please try again.</p>`;
  }
}

// Searches rooms by city using the backend search route
async function searchRooms() {
  const city = searchInput.value.trim();

  if (city === "") {
    loadAllRooms();
    return;
  }

  try {
    const response = await fetch(`/rooms/search?city=${encodeURIComponent(city)}`);
    const rooms = await response.json();
    renderRooms(rooms);
  } catch (err) {
    console.error("Error searching rooms:", err);
    roomsContainer.innerHTML = `<p class="no-results">Search failed. Please try again.</p>`;
  }
}

// Redirects to the update page with the room's id in the URL
function editRoom(id) {
  window.location.href = `updateRoom.html?id=${id}`;
}

// Deletes a room after confirmation, then refreshes the list
async function deleteRoom(id) {
  const confirmDelete = confirm("Are you sure you want to delete this room listing?");
  if (!confirmDelete) return;

  try {
    await fetch(`/rooms/${id}`, { method: "DELETE" });
    loadAllRooms(); // refresh homepage after deletion
  } catch (err) {
    console.error("Error deleting room:", err);
    alert("Failed to delete room. Please try again.");
  }
}

// Event Listeners
searchBtn.addEventListener("click", searchRooms);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  loadAllRooms();
});

// Allow pressing "Enter" inside the search box to trigger search
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchRooms();
});

// Load all rooms as soon as the page opens
loadAllRooms();
