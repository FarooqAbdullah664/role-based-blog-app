// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const blogRoutes = require("./routes/blogs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Replace with your MongoDB URI (or set as environment variable)
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://Farooqabdullah:Farooq@cluster0.mmqaeni.mongodb.net/roleAuthDB?retryWrites=true&w=majority";

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Connect to MongoDB
mongoose.connect('mongodb+srv://Farooqabdullah:Farooq@cluster0.mmqaeni.mongodb.net/roleAuthDB?retryWrites=true&w=majority')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

// Routes
app.use("/api", authRoutes);
app.use("/api", blogRoutes);

// Serve index.html for root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
