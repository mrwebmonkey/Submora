import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { AppContext } from "@/content/AppContext";

const optionLetters = ["A", "B", "C", "D"];

const StudentTestPaper = () => {

    const { backendUrl } = useContext(AppContext);

    const { testId } = useParams();
    const navigate = useNavigate();
    const [test, setTest] = useState(null);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchTest = async () => {
            try {
                axios.defaults.withCredentials = true;
                const { data } = await axios.get(`${backendUrl}/api/testPaper/get/${testId}`);
                if (data) {
                    setTest(data.paper);
                    setTimeLeft(data.paper.timeLimit * 60);
                }
            } catch {
                toast.error("Failed to load test.");
            } finally {
                setLoading(false);
            }
        };
        fetchTest();
    }, [testId]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [test]);

    const handleOptionSelect = (qIndex, optionLetter) => {
        setAnswers((prev) => ({
            ...prev,
            [qIndex]: optionLetter,
        }));
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };

    const handleSubmit = async () => {
        if (!test) return;
        setSubmitting(true);
        try {
            axios.defaults.withCredentials = true;

            const { data } = await axios.post(`${backendUrl}/api/testPaper/submit`, {
                testId,
                answers,
            });

            toast.success(`Submitted! Score: ${data.score}/${data.total}`);
            navigate("/student/dashboard"); // or show score page

        } catch (err) {
            console.error("Submission error:", err);
            if (err.response) {
                console.error("Backend responded with:", err.response.data);
            }
            toast.error("Failed to submit test.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading || !test || !test.questions) {
        return (
            <div className="min-h-screen bg-black text-white flex justify-center items-center">
                <Loader2 className="animate-spin h-8 w-8" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white px-6 py-10">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-3xl font-bold">{test.title}</h2>
                    <div className="text-xl font-mono bg-gray-900 px-4 py-2 rounded-lg">
                        ⏱ {formatTime(timeLeft)}
                    </div>
                </div>

                {test.questions.map((q, idx) => (
                    <div
                        key={idx}
                        className="bg-zinc-900 rounded-xl p-6 shadow-md space-y-4 border border-zinc-700"
                    >
                        <h3 className="text-lg font-semibold">
                            {idx + 1}. {q.question}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {q.options.map((opt, optIdx) => {
                                const letter = optionLetters[optIdx];
                                return (
                                    <button
                                        key={optIdx}
                                        onClick={() => handleOptionSelect(idx, letter)}
                                        className={`w-full text-left px-4 py-3 rounded-lg border transition duration-300 ${answers[idx] === letter
                                            ? "bg-green-600 border-green-500"
                                            : "bg-zinc-800 hover:bg-zinc-700 border-zinc-600"
                                            }`}
                                    >
                                        <span className="font-bold mr-2">{letter}.</span> {opt}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}

                <div className="text-center">
                    <button
                        disabled={submitting}
                        onClick={handleSubmit}
                        className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300"
                    >
                        {submitting ? (
                            <span className="flex items-center justify-center gap-2">
                                <Loader2 className="animate-spin h-5 w-5" /> Submitting...
                            </span>
                        ) : (
                            "Submit Test"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StudentTestPaper;
