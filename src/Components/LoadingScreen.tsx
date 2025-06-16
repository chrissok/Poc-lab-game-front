import React from "react";

interface LoadingScreenProps {
  progress: number;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress }) => {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center">
      <div className="w-64 h-64 mb-8">
        {/* Add your logo or loading animation here */}
        <div className="w-full h-full bg-white/10 rounded-full animate-pulse" />
      </div>
      <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 text-white text-lg">
        Loading... {Math.round(progress)}%
      </p>
    </div>
  );
};

export default LoadingScreen;
