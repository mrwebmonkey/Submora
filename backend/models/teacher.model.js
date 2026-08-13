import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed
  batchCount: { type: Number, default: 0 }, // Number of batches assigned
  batchList: { type: [String], default: [] }, // List of batch IDs
  paperCount: { type: Number, default: 0 }, // Number of papers assigned
  paperList: { type: [String], default: [] }, // List of paper IDs
});

export default mongoose.model("Teacher", teacherSchema);
