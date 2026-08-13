const NameSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      {/* Full name placeholder */}
      <div className="w-40 h-6 bg-black rounded" />
      
      {/* Role/title placeholder */}
      <div className="w-24 h-4 bg-black/50 rounded" />
    </div>
  );
};

export default NameSkeleton;
