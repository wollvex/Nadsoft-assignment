const express = require("express");
const mongoose = require("mongoose");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB connected");
})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});

// Routes
app.use("/students", studentRoutes);

// Default Route (Optional)
app.get("/", (req, res) => {
    res.send("Student API is running...");
});

module.exports = app;
