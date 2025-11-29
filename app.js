import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import createStudentRoute from './routes/createStudent.js';
import readStudentRoute from './routes/readStudent.js';
import updateStudentRoute from './routes/updateStudent.js';
import deleteStudentRoute from './routes/deleteStudent.js';

dotenv.config();

const app = express();
app.use(express.json());

// Validate environment variable
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error('MONGO_URI is not defined in environment variables!');
  process.exit(1);
}

async function main() {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB Atlas');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}
main();

// Use routes
app.use('/api/students', createStudentRoute);
app.use('/api/students', readStudentRoute);
app.use('/api/students', updateStudentRoute);
app.use('/api/students', deleteStudentRoute);

// Root and health endpoints
app.get('/', (req, res) => {
  res.send('Student MEN microproject is running!');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Healthy', timestamp: new Date() });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Application URL: http://localhost:${port}`);
}).on('error', (err) => {
  console.error('Server loading error:', err);
  process.exit(1);
});
