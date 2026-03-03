const express = require("express");
const cors = require("cors");

const uploadRoute = require("./routes/upload");
const matchRoute = require("./routes/match");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/upload", uploadRoute);
app.use("/api/match", matchRoute);

// Test route
app.get("/", (req, res) => {
  res.send("SmartHire AI Backend Running 🚀");
});

// Start server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
