const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // <--- 1. Import CORS
const app = express();
const port = 3000;

// Hardcoded user credentials (No DB required)
const user = {
  username: "admin",
  password: "1234"
};

// 2. Configure CORS to only allow the frontend URL (http://localhost:5173)
const corsOptions = {
    // This MUST match the origin/port where your React app is running (e.g., Vite default)
    origin: 'http://localhost:5173', 
    methods: ['GET', 'POST'], // Allow only the necessary methods
    credentials: true, // Optional: Allows cookies/authorization headers
};

// --- 3. Apply the configured CORS Middleware ---
app.use(cors(corsOptions));

// Middleware to parse incoming request bodies
app.use(bodyParser.json());

// --- POST /login Route ---
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Check if the provided credentials match the hardcoded user
  if (username === user.username && password === user.password) {
    // If match → respond: { "success": true, "message": "Login successful!" }
    res.json({
      success: true,
      message: "Login successful!"
    });
  } else {
    // If incorrect → respond: { "success": false, "message": "Invalid credentials" }
    res.json({
      success: false,
      message: "Invalid credentials"
    });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  console.log(`CORS configured for frontend at ${corsOptions.origin}`);
});