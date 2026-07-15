const express = require("express");

const app = express();

app.use(express.json());

let students = [
    "Harsh",
    "Rahul",
    "Aman"
];

app.get("/", (req, res) => {
    res.send("Assignment 1 CRUD API is Running...");
});

app.get("/students", (req, res) => {
    res.json(students);
});

app.post("/students", (req, res) => {
    const { name } = req.body;

    students.push(name);

    res.json({
        message: "Student Added Successfully",
        students
    });
});

app.put("/students/:id", (req, res) => {
    const id = req.params.id;

    const { name } = req.body;

    students[id] = name;

    res.json({
        message: "Student Updated Successfully",
        students
    });
});

app.delete("/students/:id", (req, res) => {
    const id = req.params.id;

    students.splice(id, 1);

    res.json({
        message: "Student Deleted Successfully",
        students
    });
});

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});