import { User } from "lucide-react";

const AvatarSkeleton = () => {
  return (
    <div className="w-20 h-20 border-2 rounded-full shadow-lg bg-black flex items-center justify-center animate-pulse">
      <User size={32} className="text-white/50" />
    </div>
  );
};

export default AvatarSkeleton;
