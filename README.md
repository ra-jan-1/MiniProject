# Student MEN Microproject

Simple MEN stack microproject for creating, reading, updating, and deleting student records.

## Features
- Express + Mongoose + dotenv
- Routes for CREATE, READ, UPDATE, DELETE (by student_id)
- Validation in Mongoose schema
- Example Postman requests included in project README

## How to run
1. npm install
2. Create `.env` with MONGO_URI (do not commit `.env`)
3. npm run dev
4. Use Postman:
   - POST http://localhost:3000/api/students
   - GET  http://localhost:3000/api/students
