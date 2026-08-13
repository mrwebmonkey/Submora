import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    techStack: [{ type: String }], // ["React", "MongoDB"]
    screenshots: [{ type: String }], // Cloudinary image URLs
    videoDemoUrl: { type: String }, // Cloudinary video URL
    liveLink: { type: String },
    repoLink: { type: String },
    category: { type: String }, // e.g., Web App, Game, ML
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    feedback: { type: String, trim: true, default: "" },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
    reviewedAt: { type: Date },
    reviewHistory: [
      {
        status: {
          type: String,
          enum: ["Pending", "Approved", "Rejected"],
          required: true,
        },
        feedback: { type: String, trim: true, default: "" },
        reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
        reviewedAt: { type: Date, default: Date.now },
      },
    ],
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch" }, // Reference to Batch
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
  },
  { timestamps: true },
);

projectSchema.index({ owner: 1, status: 1, createdAt: -1 });
projectSchema.index({ batch: 1, status: 1, createdAt: -1 });

export default mongoose.model("Project", projectSchema);
