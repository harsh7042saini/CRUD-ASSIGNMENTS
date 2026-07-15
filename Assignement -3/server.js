const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const studentRoute = require("./routes/studentRoute");

app.use("/students", studentRoute);

app.get("/", (req, res) => {
    res.send("Assignment 3 MongoDB CRUD API Running");
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});