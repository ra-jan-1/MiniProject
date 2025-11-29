import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  student_id: {
    type: String,
    required: [true, 'Student ID is required'],
    unique: true
  },
  name: {
    type: String,
    required: [true, 'Student name is required'],
    minlength: [3, 'Student name must be at least 3 characters long']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/\S+@\S+\.\S+/, 'Please use a valid email address']
  },
  program: {
    type: String,
    required: [true, 'Program is required']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [16, 'Age must be at least 16'],
    max: [120, 'Age must be below 120']
  }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
export default Student;
