import React, { useContext, useState } from "react";
import Aurora from "../components/background/Aurora";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { AppContext } from "@/content/AppContext";

const StudentAuthPage = () => {
  const navigate = useNavigate();

  const { backendUrl, getStudentData, setIsLoggedIn } = useContext(AppContext);

  // State to manage login/signup mode and password visibility
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form data state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rollNo, setRollNo] = useState("");

  // Toggle between login and signup modes
  const toggleMode = () => setIsLogin(!isLogin);
  const togglePassword = () => setShowPassword(!showPassword);

  // Handle form submission (login/signup logic)
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      axios.defaults.withCredentials = true;

      if (isLogin) {
        // Login logic
        const { data } = await axios.post(`${backendUrl}/api/student/auth/login`, {
          email,
          password,
        });

        if (data.success) {
          toast.success(data.message);
          setIsLoggedIn(true);
          getStudentData();
          navigate("/student/dashboard");
        } else {
          toast.error(data.message);
        }
      } else {
        // Signup logic
        const { data } = await axios.post(`${backendUrl}/api/student/auth/register`, {
          fullname: name,
          email,
          password,
          universityRollNumber: rollNo,
        });

        if (data.success) {
          toast.success(data.message);
          setIsLoggedIn(true);
          getStudentData();
          navigate("/student/dashboard");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.error("Error during authentication:", error);
      toast.error(error.message);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Aurora Spotlight Background */}
      <div className="absolute top-0 left-0 w-full h-[60vh] z-0 pointer-events-none">
        <Aurora
          colorStops={["#7CFF67", "#B19EFF", "#5227FF"]}
          blend={0.01}
          amplitude={0.5}
          speed={1.0}
        />
      </div>

      {/* Auth Form */}
      <div className="relative z-10 flex justify-center items-center min-h-screen px-4">
        <div className="w-full max-w-md bg-black/80 backdrop-blur-md p-8 rounded-2xl shadow-2xl space-y-6">
          <h2 className="text-3xl font-bold text-center">
            {isLogin ? "Student Login" : "Student Signup"}
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm mb-1">Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="e.g. Rohan Mehta"
                    className="w-full px-4 py-2 rounded-xl bg-black text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">
                    University Roll No.
                  </label>
                  <input
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    type="text"
                    placeholder="e.g. 23UCS1234"
                    className="w-full px-4 py-2 rounded-xl bg-black text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="student@example.com"
                className="w-full px-4 py-2 rounded-xl bg-black text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div className="relative">
              <label className="block text-sm mb-1">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-xl bg-black text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-9 text-white/60 hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-green-400 text-black font-semibold py-2 rounded-xl hover:bg-green-300 transition"
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <div className="text-center text-sm text-white/70">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={toggleMode}
              className="text-green-400 hover:underline ml-1"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAuthPage;
