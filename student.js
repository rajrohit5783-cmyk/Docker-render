/**
 * In-memory array to store student data
 */
const students = [];

/**
 * Adds a new student
 * @param {string} name - Name of student
 * @param {number} marks - Marks of student
 * @returns {Object} student object
 */
function addStudent(name, marks) {
  const student = {
    id: students.length + 1,
    name,
    marks
  };
  students.push(student);
  return student;
}

/**
 * Returns all students
 * @returns {Array}
 */
function getStudents() {
  return students;
}

/**
 * Calculates average marks
 * @returns {number}
 */
function getAverage() {
 if (students.length === 0) return 0;

let total = 0;

students.forEach(s => total += Number(s.marks));  

return total / students.length;
}

/**
 * Deletes a student by ID
 * @param {number} id
 */
function deleteStudent(id) {
  const index = students.findIndex(s => s.id === id);

  if (index === -1) return false;

  students.splice(index, 1);
  return true;
}

/**
 * Updates a student by ID
 * @param {number} id
 * @param {string} name
 * @param {number} marks
 */
function updateStudent(id, name, marks) {
  const student = students.find(s => s.id === id);

  if (!student) return null;

  if (name !== undefined) {
    student.name = name;
  }

  if (marks !== undefined) {
    student.marks = marks;
  }

  return student;
}

module.exports = {
  addStudent,
  getStudents,
  getAverage,
  deleteStudent,
  updateStudent
};
