const Student = require("../models/Student");

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ student });
});

const getStudents = asyncHandler(async (req, res) => {
  const query = req.query.q?.trim();
  const filter = query
    ? {
        $or: ["fullName", "email", "course"].map((field) => ({
          [field]: { $regex: escapeRegex(query), $options: "i" },
        })),
      }
    : {};

  const students = await Student.find(filter).sort({ fullName: 1 });
  res.json({ students });
});

const getStudentCount = asyncHandler(async (_req, res) => {
  const totalStudents = await Student.countDocuments();
  res.json({ totalStudents });
});

const updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!student) {
    return res.status(404).json({ message: "Student not found." });
  }

  res.json({ student });
});

const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found." });
  }

  res.json({ message: "Student deleted successfully." });
});

module.exports = {
  createStudent,
  deleteStudent,
  getStudentCount,
  getStudents,
  updateStudent,
};
