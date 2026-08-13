import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Hashed
    universityRollNumber: { type: String, unique: true, sparse: true }, // Optional for students
    projectCount: { type: Number, default: 0 }, // Number of projects submitted
    projectList: { type: [String], default: [] }, // List of project IDs
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
