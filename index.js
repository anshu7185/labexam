const express = require("express");
const app = express();

const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Custom Middleware (logs every request)
app.use((req, res, next) => {
  const currentTime = new Date().toLocaleString();
  console.log(`Request received at: ${currentTime}`);
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory user storage
let users = [];

 //routes //

// 1. Root Route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// 2. Get All Users
app.get("/users", (req, res) => {
  res.json(users);
});

// 3. Add New User
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  // Validation
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  // Check duplicate email
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json({ message: "User added", user: newUser });
});

// 4. Delete User
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const userIndex = users.findIndex(user => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(userIndex, 1);
  res.json({ message: "User deleted successfully" });
});

// 5. Login Route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Hardcoded credentials
  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({ message: "Login successful" });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

  //start server //

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
