import QuestionPaper from '../models/questionPaper.model.js'
import Teacher from '../models/teacher.model.js'

export const createPaper = async (req, res) => {
    const { title, description, timeLimit, questions } = req.body;
    const teacherId = req.userId;

    // validate fields
    if (!title || !description || !timeLimit || !questions) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // validate questions
    if (!Array.isArray(questions) || questions.length === 0) {
        return res.status(400).json({ success: false, message: "Questions must be a non-empty array" });
    }

    try {
        const teacher = await Teacher.findById(teacherId);
        if (!teacher) {
            return res.status(404).json({ success: false, message: "Teacher not found", teacherId: teacherId });
        }

        // creating new question paper
        const newQuestionPaper = new QuestionPaper({
            title,
            description,
            timeLimit,
            questions,
            createdBy: teacherId
        })

        // save the question paper
        await newQuestionPaper.save();
        res.status(201).json({ success: true, message: "Question paper created successfully", questionPaper: newQuestionPaper });

        // update teacher's paper list
        teacher.paperList.push(newQuestionPaper._id);
        teacher.paperCount += 1;
        await teacher.save();

    } catch (error) {
        console.log("Error creating question paper:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deletePaper = async (req, res) => {
    const { id } = req.params;
    try {
        // find the paper and delete
        const deleteQuestionPaper = await QuestionPaper.findByIdAndDelete(id);
        if (!deleteQuestionPaper) {
            return res.status(404).json({ success: false, message: "Question paper not found" });
        }

        // updating teacher paper list and count
        const teacher = await Teacher.findById(deleteQuestionPaper.createdBy);
        if (teacher) {
            teacher.paperList = teacher.paperList.filter(paperId => paperId.toString() !== id);
            teacher.paperCount -= 1;
            await teacher.save();
        }

        res.status(200).json({ success: true, message: "Question paper deleted successfully" });

    } catch (error) {
        console.log("Error deleting question paper:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getPaper = async (req, res) => {
    const { id } = req.params;
    try {
        const paper = await QuestionPaper.findById(id);
        if (!paper) {
            return res.status(404).json({ success: false, message: "Question paper not found" });
        }
        res.status(200).json({ success: true, message: "Question paper found", paper });
    } catch (error) {
        console.log("Error fetching question paper:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllPapers = async (req, res) => {
    try {
        
        const papers = await QuestionPaper.find();
        res.status(200).json({ success: true, message: "All question papers found", papers });
    } catch (error) {
        console.log("Error fetching all question papers:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const submitPaper = async (req, res) => {
    try {
        const { testId, answers } = req.body; // answers: { "0": "A", "1": "C", ... }

        if (!testId || !answers) {
            return res.status(400).json({ message: "Missing testId or answers" });
        }

        const paper = await QuestionPaper.findById(testId);
        if (!paper) {
            return res.status(404).json({ message: "Question paper not found" });
        }

        let score = 0;
        const total = paper.questions.length;

        paper.questions.forEach((q, index) => {
            const submittedAnswer = answers[index];
            if (submittedAnswer && submittedAnswer === q.correctAnswer) {
                score++;
            }
        });

        return res.status(200).json({
            success: true,
            message: "Test submitted successfully",
            score,
            total,
        });
    } catch (error) {
        console.error("Error submitting test:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

