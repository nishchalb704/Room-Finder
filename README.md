# RoomFinder 🏠

RoomFinder is a simple, beginner-friendly **room rental listing platform** where
property owners can list empty rooms and users can search for rooms by city.
It is built as a full-stack CRUD (Create, Read, Update, Delete) application
using plain HTML, CSS, JavaScript on the frontend, and Node.js + Express on
the backend, with a JSON file acting as the database.

This project was built to demonstrate core full-stack concepts (REST APIs,
CRUD operations, DOM manipulation, client-server communication) without the
complexity of authentication, databases, or payment systems — making it easy
to understand, explain, and extend.

---

## Features

- View all available room listings on the homepage
- Search rooms by city
- Add a new room listing via a form
- Edit/update an existing room listing
- Delete a room listing
- Fully responsive design (works on mobile and desktop)
- Clean blue-themed UI built with Flexbox (no CSS frameworks)

---

## Technologies Used

**Frontend:**
- HTML5
- CSS3 (Flexbox, responsive design)
- Vanilla JavaScript (Fetch API, DOM manipulation)

**Backend:**
- Node.js
- Express.js

**Database:**
- JSON file (`rooms.json`) — no MongoDB, SQL, or Firebase used

---

## Folder Structure

```
RoomFinder/
│
├── public/
│   ├── index.html          # Homepage - view & search rooms
│   ├── addRoom.html        # Form to add a new room
│   ├── updateRoom.html     # Form to edit an existing room
│   ├── style.css           # Shared styling for all pages
│   ├── script.js           # Homepage logic (fetch, search, delete)
│   ├── addRoom.js          # Add Room form logic
│   └── updateRoom.js       # Update Room form logic
│
├── routes/
│   └── roomRoutes.js       # All /rooms API routes (CRUD)
│
├── rooms.json               # JSON "database" storing room data
├── server.js                 # Express server entry point
├── package.json
└── README.md
```

---

## API Endpoints

| Method | Route                     | Description                        |
|--------|----------------------------|-------------------------------------|
| GET    | `/rooms`                  | Get all rooms                      |
| GET    | `/rooms/search?city=...`  | Search rooms by city               |
| GET    | `/rooms/:id`               | Get a single room by id            |
| POST   | `/rooms`                  | Add a new room                     |
| PUT    | `/rooms/:id`               | Update an existing room            |
| DELETE | `/rooms/:id`               | Delete a room                      |

---

## Installation Steps

1. Make sure you have **Node.js** installed on your system.
2. Clone or download this project folder.
3. Open a terminal inside the `RoomFinder` folder.
4. Install dependencies:

   ```bash
   npm install
   ```

---

## How to Run

1. Start the server:

   ```bash
   npm start
   ```

2. Open your browser and go to:

   ```
   http://localhost:3000
   ```

3. You should see the RoomFinder homepage with sample room listings.

---

## Future Improvements

- Add user authentication (login/signup) so owners manage only their own listings
- Add image upload support for rooms
- Add filters for rent range, number of bedrooms, etc.
- Move from JSON file storage to a real database (MongoDB/MySQL) for scalability
- Add pagination for large numbers of listings
- Add form validation messages instead of basic browser alerts
- Deploy the app online (e.g., Render, Railway, or Vercel + backend host)

---

## Author

Built as a learning project to practice full-stack development concepts:
REST APIs, CRUD operations, and client-server communication.
