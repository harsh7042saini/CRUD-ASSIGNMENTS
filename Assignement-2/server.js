const express = require("express");

const app = express();

app.use(express.json());

const studentRoute = require("./routes/studentRoute");

app.use("/students", studentRoute);

app.get("/", (req, res) => {
    res.send("Assignment 2 API Running");
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});