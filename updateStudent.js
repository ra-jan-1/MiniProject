import express from 'express';
import Student from '../models/student.js';

const router = express.Router();

router.put('/:student_id', async (req, res) => {
  try {
    const { student_id } = req.params;
    const { name, email, program, age } = req.body;

    if (!name || !email || !program || !age) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const updatedStudent = await Student.findOneAndUpdate(
      { student_id },
      { name, email, program, age },
      { new: true } // return updated doc
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: `Student with ID ${student_id} not found` });
    }

    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
