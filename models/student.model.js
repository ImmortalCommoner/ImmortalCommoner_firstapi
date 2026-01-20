const db = require('../config/db');

const getAllStudents = async () => {
  const [rows] = await db.query('SELECT * FROM tbl_student');
  return rows;
};

const getStudentById = async (id) => {
  const [rows] = await db.query(
    'SELECT * FROM tbl_student WHERE id = ?',
    [id]
  );
  return rows[0];
};

const createStudent = async (student) => {
  const { firstname, lastname, gender, department_id, status } = student;

  const [result] = await db.query(
    `INSERT INTO tbl_student 
     (firstname, lastname, gender, department_id, status)
     VALUES (?, ?, ?, ?, ?)`,
    [firstname, lastname, gender, department_id, status || 'ACTIVE']
  );

  return { id: result.insertId, ...student };
};

const updateStudent = async (id, student) => {
  const { firstname, lastname, gender, department_id } = student;

  await db.query(
    `UPDATE tbl_student
     SET firstname=?, lastname=?, gender=?, department_id=?
     WHERE id=?`,
    [firstname, lastname, gender, department_id, id]
  );
};

const updateStudentStatus = async (id, status) => {
  await db.query(
    'UPDATE tbl_student SET status=? WHERE id=?',
    [status, id]
  );
};

const deleteStudent = async (id) => {
  await db.query(
    'DELETE FROM tbl_student WHERE id=?',
    [id]
  );
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  updateStudentStatus,
  deleteStudent
};