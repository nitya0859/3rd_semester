
const Student = require('../models/Student');
const mongoose = require('mongoose');

// POST - Add student
exports.addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        res.status(400).json({ message: error.message });
    }
};

// GET - Get all students
exports.getStudents = async (req, res) => {
    try {
        let filter = {};

        if (req.query.minAge) {
            filter.age = { $gte: Number(req.query.minAge) };
        }

        const students = await Student.find(filter);

        res.json(students);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET - Get student by ID
exports.getStudentById = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Student ID"
            });
        }

        const student = await Student.findById(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT - Update student
exports.updateStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Student ID"
            });
        }

        const student = await Student.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        res.status(400).json({ message: error.message });
    }
};

// DELETE - Delete student
exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Student ID"
            });
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
