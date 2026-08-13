import React from "react";
import Aurora from "../components/background/Aurora";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProjectCard from "@/components/layouts/ProjectCard";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="relative min-h-screen w-full bg-black text-white overflow-hidden">
        {/* Aurora Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Aurora
            colorStops={["#7CFF67", "#B19EFF", "#5227FF"]}
            blend={0.01}
            amplitude={0.5}
            speed={1.0}
          />
        </div>

        {/* 404 Content */}
        <div className="relative z-10 flex flex-col justify-center items-center min-h-screen text-center space-y-6 px-4">
          <h1 className="text-7xl md:text-9xl font-extrabold tracking-wider">
            404
          </h1>
          <p className="text-xl md:text-2xl text-white/80">
            Oops! The page you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-400 text-black font-semibold rounded-lg hover:bg-green-300 transition"
          >
            <ArrowLeft size={18} />
            Go Back Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
