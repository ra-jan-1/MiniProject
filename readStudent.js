import express from 'express';
import Student from '../models/student.js';

const router = express.Router();

// GET all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    if (students.length === 0) {
      return res.status(404).json({ message: 'No students found' });
    }
    res.status(200).json(students);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET student by student_id
router.get('/:student_id', async (req, res) => {
  try {
    const { student_id } = req.params;
    const student = await Student.findOne({ student_id });
    if (!student) {
      return res.status(404).json({ message: `Student with ID ${student_id} not found` });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
