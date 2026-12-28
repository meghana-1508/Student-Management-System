const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      maxlength: [100, "Full name cannot exceed 100 characters."],
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email address."],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [30, "Phone cannot exceed 30 characters."],
      default: "",
    },
    course: {
      type: String,
      required: [true, "Course is required."],
      trim: true,
      maxlength: [100, "Course cannot exceed 100 characters."],
    },
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
