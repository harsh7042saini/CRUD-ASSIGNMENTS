const Student = require("../models/studentModel");

// GET ALL
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET BY ID
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CREATE
const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student Added Successfully",
            student,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Student Updated Successfully",
            student,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE
const deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent,
};