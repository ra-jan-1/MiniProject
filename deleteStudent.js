import express from 'express';
import Student from '../models/student.js';

const router = express.Router();

router.delete('/:student_id', async (req, res) => {
  try {
    const { student_id } = req.params;

    const deleted = await Student.findOneAndDelete({ student_id });
    if (!deleted) {
      return res.status(404).json({ message: `Student with ID ${student_id} not found` });
    }

    res.status(200).json({ message: `Student with ID ${student_id} deleted successfully` });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
