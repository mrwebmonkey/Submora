import React from "react";

const ProjectViewSkeleton = () => {
  return (
    <div className="min-h-screen w-full bg-black text-white px-4 py-10">
      <div className="max-w-5xl mx-auto space-y-10 animate-pulse">

        {/* Title */}
        <div className="h-10 bg-white/10 rounded-md mx-auto w-1/2" />

        {/* Description */}
        <div className="space-y-2 bg-white/5 p-4 rounded-xl">
          <div className="h-5 w-1/4 bg-white/10 rounded" />
          <div className="h-4 w-full bg-white/10 rounded" />
          <div className="h-4 w-5/6 bg-white/10 rounded" />
        </div>

        {/* Tech Stack */}
        <div className="space-y-2 bg-white/5 p-4 rounded-xl">
          <div className="h-5 w-1/4 bg-white/10 rounded" />
          <div className="h-4 w-2/3 bg-white/10 rounded" />
        </div>

        {/* Category and Dates */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2 bg-white/5 p-4 rounded-xl">
            <div className="h-4 w-1/3 bg-white/10 rounded" />
            <div className="h-4 w-1/2 bg-white/10 rounded" />
          </div>
          <div className="space-y-2 bg-white/5 p-4 rounded-xl">
            <div className="h-4 w-1/3 bg-white/10 rounded" />
            <div className="h-4 w-1/2 bg-white/10 rounded" />
          </div>
        </div>

        {/* Screenshots */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="aspect-video bg-white/10 rounded-xl" />
          <div className="aspect-video bg-white/10 rounded-xl" />
        </div>

        {/* Video Demo */}
        <div className="space-y-2 bg-white/5 p-4 rounded-xl">
          <div className="h-5 w-1/4 bg-white/10 rounded" />
          <div className="aspect-video bg-white/10 rounded-xl" />
        </div>

        {/* Links */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="h-12 bg-white/10 rounded-lg" />
          <div className="h-12 bg-white/10 rounded-lg" />
        </div>

      </div>
    </div>
  );
};

export default ProjectViewSkeleton;
