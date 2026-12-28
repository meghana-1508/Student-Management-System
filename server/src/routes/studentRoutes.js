const express = require("express");
const {
  createStudent,
  deleteStudent,
  getStudentCount,
  getStudents,
  updateStudent,
} = require("../controllers/studentController");

const router = express.Router();

router.get("/count", getStudentCount);
router.route("/").get(getStudents).post(createStudent);
router.route("/:id").put(updateStudent).delete(deleteStudent);

module.exports = router;
