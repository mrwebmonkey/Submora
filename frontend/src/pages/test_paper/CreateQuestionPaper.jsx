import React, { useContext, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { AppContext } from "@/content/AppContext";
import { useNavigate } from "react-router-dom";

const CreateQuestionPaper = () => {
  const navigator = useNavigate();

  const { backendUrl, refreshTeacherData } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeLimit, setTimeLimit] = useState(30);
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { question: "", options: ["", "", "", ""], correctAnswer: "" }]);
  };

  const removeQuestion = (index) => {
    const updated = [...questions];
    updated.splice(index, 1);
    setQuestions(updated);
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    if (field === "question") updated[index].question = value;
    if (field === "correctAnswer") updated[index].correctAnswer = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !timeLimit || questions.length === 0) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(`${backendUrl}/api/testPaper/create`, {
        title,
        description,
        timeLimit,
        questions,
      });

      if (data.success) {
        toast.success("Question Paper Created");
        setTitle("");
        setDescription("");
        setTimeLimit(30);
        setQuestions([{ question: "", options: ["", "", "", ""], correctAnswer: "" }]);
        await refreshTeacherData();
        navigator("/teacher/dashboard");
      } else {
        toast.error(data.message || "Failed to create paper");
      }

    } catch (err) {
      console.error(err);
      toast.error("Failed to create paper");
    }
  };

  return (
    <div className="min-h-screen w-full bg-black text-white px-4 py-10">
      <div className="max-w-6xl mx-auto rounded-2xl bg-zinc-900 shadow-xl p-8">
        <h2 className="text-4xl font-bold text-center mb-8 text-white tracking-tight">
          ✍️ Create a New Question Paper
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none shadow-inner"
              placeholder="Paper Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="number"
              className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none shadow-inner"
              placeholder="Time Limit (in minutes)"
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
            />
          </div>

          <textarea
            className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none shadow-inner"
            placeholder="Short Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />

          {questions.map((q, idx) => (
            <div
              key={idx}
              className="bg-zinc-800 rounded-2xl p-6 space-y-4 shadow-md border border-zinc-700 relative"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold tracking-wide text-white">
                  🧠 Question {idx + 1}
                </h3>
                {questions.length > 1 && (
                  <button type="button" onClick={() => removeQuestion(idx)}>
                    <Trash2 className="text-red-400 hover:text-red-500 transition" />
                  </button>
                )}
              </div>

              <input
                type="text"
                className="w-full p-3 rounded-lg bg-zinc-900 text-white outline-none border border-zinc-700"
                placeholder="Enter the question"
                value={q.question}
                onChange={(e) => handleQuestionChange(idx, "question", e.target.value)}
              />

              <div className="grid grid-cols-2 gap-4">
                {["A", "B", "C", "D"].map((opt, i) => (
                  <input
                    key={i}
                    type="text"
                    className="w-full p-3 rounded-lg bg-zinc-900 text-white outline-none border border-zinc-700"
                    placeholder={`Option ${opt}`}
                    value={q.options[i]}
                    onChange={(e) => handleOptionChange(idx, i, e.target.value)}
                  />
                ))}
              </div>

              <select
                className="w-full p-3 rounded-lg bg-zinc-900 text-white border border-zinc-700"
                value={q.correctAnswer}
                onChange={(e) => handleQuestionChange(idx, "correctAnswer", e.target.value)}
              >
                <option value="">✅ Select Correct Option</option>
                {["A", "B", "C", "D"].map((opt, i) => (
                  <option key={i} value={opt}>
                    Option {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={addQuestion}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg transition"
            >
              <Plus size={18} /> Add Another Question
            </button>
          </div>

          <div className="text-center pt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-4 text-white font-bold text-lg rounded-xl shadow-xl tracking-wide transition"
            >
              Create Paper
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateQuestionPaper;
