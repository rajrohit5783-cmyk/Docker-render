const express = require("express");
const app = express();

const {
  addStudent,
  getStudents,
  getAverage,
  deleteStudent,
  updateStudent
} = require("./student");

app.use(express.json());

/**
 * Add a new student
 */
app.post("/students", (req, res) => {
  const { name, marks } = req.body;

  const student = addStudent(name, marks);

  res.status(201).json(student);
});

/**
 * Get all students
 */
app.get("/students", (req, res) => {
  res.json(getStudents());
});

/**
 * Get average marks
 */
app.get("/students/average", (req, res) => {
  res.json({
    average: getAverage()
  });
});

/**
 * Deletes a student by ID
 */
app.delete("/students/:id", (req, res) => {
  const success = deleteStudent(Number(req.params.id));

  if (!success) {
    return res.status(404).json({
      error: "Student not found"
    });
  }

  res.json({
    message: "Student deleted"
  });
});

/**
 * Updates a student by ID
 */
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const { name, marks } = req.body;

  const updatedStudent = updateStudent(id, name, marks);

  if (!updatedStudent) {
    return res.status(404).json({
      error: "Student not found"
    });
  }

  res.json(updatedStudent);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});