import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-10">
      <div className="w-16 h-16 border-8 border-gray-800 border-t-purple-500 rounded-none animate-spin shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
      <p className="font-pixel text-[10px] text-purple-400 animate-pulse tracking-widest">
        RENDERING PIXELS...
      </p>
    </div>
  );
};

export default Spinner;