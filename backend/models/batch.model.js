import mongoose from "mongoose";

const batchSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true }, // teacher
  inviteCode: { type: String, required: true, unique: true }, // used in invite URL
  deadline: { type: Date }, // optional
  submissions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
}, { timestamps: true });

export default mongoose.model("Batch", batchSchema);