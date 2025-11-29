import express from 'express';
import Student from '../models/student.js';


const router = express.Router();

router.post('/', async (req, res) => {
  try {
    // optional logging for debugging
    console.log('Create request body:', req.body);

    const { student_id, name, email, program, age } = req.body;

    if (!student_id || !name || !email || !program || !age) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const newStudent = new Student({
      student_id,
      name,
      email,
      program,
      age
    });

    const saved = await newStudent.save();
    res.status(201).json(saved);
  } catch (error) {
    // Duplicate key or validation errors will be returned here
    res.status(400).json({ message: error.message });
  }
});

export default router;
