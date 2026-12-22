const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
const sessionRoutes = require("./routes/sessionRoutes");
app.use("/api/sessions", sessionRoutes);
console.log("SESSION ROUTES LOADED");


console.log("TEST ROUTE REGISTERED");

app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKING");
});

app.get("/", (req, res) => {
    res.send("Smart Study Planner Server is Running!");
});

const PORT = process.env.PORT || 5000;

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

