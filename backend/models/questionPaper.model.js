import mongoose from 'mongoose'

const questionPaperSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        timeLimit: { type: Number, required: true }, // in minutes
        questions: [
            {
                question: { type: String, required: true },
                options: [{ type: String, required: true }], // [A, B, C, D]
                correctAnswer: { type: String, required: true },
            }
        ],
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true }, // teacher who created the paper
    }
)

export default mongoose.model("QuestionPaper", questionPaperSchema);
