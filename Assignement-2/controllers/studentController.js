const students = require("../models/studentModel");

// GET ALL
const getStudents = (req, res) => {
    res.json(students);
};

// GET BY ID
const getStudentById = (req, res) => {
    const id = req.params.id;
    res.json(students[id]);
};

// POST
const addStudent = (req, res) => {
    const { name, age, gender } = req.body;

    students.push({
        name,
        age,
        gender
    });

    res.json({
        message: "Student Added Successfully",
        students
    });
};

// PUT
const updateStudent = (req, res) => {
    const id = req.params.id;

    students[id] = req.body;

    res.json({
        message: "Student Updated Successfully",
        students
    });
};

// DELETE
const deleteStudent = (req, res) => {
    const id = req.params.id;

    students.splice(id, 1);

    res.json({
        message: "Student Deleted Successfully",
        students
    });
};

module.exports = {
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent
};