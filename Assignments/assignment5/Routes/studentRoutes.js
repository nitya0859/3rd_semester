
const express = require('express');
const router = express.Router();

const {
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// POST
router.post('/', addStudent);

// GET all students
router.get('/', getStudents);

// GET student by ID
router.get('/:id', getStudentById);

// PUT
router.put('/:id', updateStudent);

// DELETE
router.delete('/:id', deleteStudent);

module.exports = router;
