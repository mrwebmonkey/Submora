import React from "react";

const SubmissionViewSkeleton = () => {
  return (
    <div className="min-h-screen w-full bg-black text-white px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-10 animate-pulse">

        {/* Page Title */}
        <div className="h-10 w-1/3 bg-white/10 rounded-md mx-auto" />

        {/* Count */}
        <div className="h-12 w-40 bg-white/10 rounded-md" />

        {/* Submission Cards Scroll Container */}
        <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white/5 rounded-xl p-4 flex items-center justify-between gap-4"
            >
              {/* Left side: Count */}
              <div className="w-10 h-10 rounded-full bg-white/10 flex-shrink-0" />

              {/* Middle: Info */}
              <div className="flex-1 space-y-2">
                <div className="h-5 w-1/2 bg-white/10 rounded" />
                <div className="h-4 w-1/3 bg-white/10 rounded" />
                <div className="h-4 w-1/4 bg-white/10 rounded" />
              </div>

              {/* Right side: Buttons */}
              <div className="flex gap-2">
                <div className="w-20 h-10 bg-white/10 rounded-lg" />
                <div className="w-20 h-10 bg-white/10 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubmissionViewSkeleton;
