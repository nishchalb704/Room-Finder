// updateRoom.js - Handles loading existing room data and saving updates

const updateRoomForm = document.getElementById("updateRoomForm");

// Read the "id" query parameter from the URL (e.g. updateRoom.html?id=3)
const urlParams = new URLSearchParams(window.location.search);
const roomId = urlParams.get("id");

// Fetch the existing room data and fill the form fields
async function loadRoomData() {
  if (!roomId) {
    alert("No room selected to update.");
    window.location.href = "index.html";
    return;
  }

  try {
    const response = await fetch(`/rooms/${roomId}`);

    if (!response.ok) {
      throw new Error("Room not found");
    }

    const room = await response.json();

    document.getElementById("roomId").value = room.id;
    document.getElementById("city").value = room.city;
    document.getElementById("owner").value = room.owner;
    document.getElementById("phone").value = room.phone;
    document.getElementById("rent").value = room.rent;
    document.getElementById("bedrooms").value = room.bedrooms;
    document.getElementById("area").value = room.area;
    document.getElementById("availableFrom").value = room.availableFrom;
    document.getElementById("availableTo").value = room.availableTo;
    document.getElementById("description").value = room.description;
  } catch (err) {
    console.error("Error loading room:", err);
    alert("Could not load room details.");
    window.location.href = "index.html";
  }
}

// Handle form submission to save updated room data
updateRoomForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const updatedRoom = {
    city: document.getElementById("city").value.trim(),
    owner: document.getElementById("owner").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    rent: Number(document.getElementById("rent").value),
    bedrooms: Number(document.getElementById("bedrooms").value),
    area: document.getElementById("area").value.trim(),
    availableFrom: document.getElementById("availableFrom").value,
    availableTo: document.getElementById("availableTo").value,
    description: document.getElementById("description").value.trim(),
  };

  try {
    const response = await fetch(`/rooms/${roomId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedRoom),
    });

    if (!response.ok) {
      throw new Error("Failed to update room");
    }

    // Redirect back to homepage after successfully updating
    window.location.href = "index.html";
  } catch (err) {
    console.error("Error updating room:", err);
    alert("Something went wrong while updating the room. Please try again.");
  }
});

// Load the room's current data as soon as the page opens
loadRoomData();
