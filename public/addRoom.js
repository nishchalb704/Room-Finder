// addRoom.js - Handles submitting the "Add Room" form

const addRoomForm = document.getElementById("addRoomForm");

addRoomForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop the page from refreshing

  // Build the room object from form field values
  const newRoom = {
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
    const response = await fetch("/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRoom),
    });

    if (!response.ok) {
      throw new Error("Failed to add room");
    }

    // Redirect back to homepage after successfully adding the room
    window.location.href = "index.html";
  } catch (err) {
    console.error("Error adding room:", err);
    alert("Something went wrong while adding the room. Please try again.");
  }
});
