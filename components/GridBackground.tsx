import React from 'react';

export const GridBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Base Grid */}
      <div className="absolute inset-0 grid-bg opacity-30"></div>
      
      {/* Ambient Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-brand-yellow/5 rounded-full blur-[120px] opacity-40"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-[100px] opacity-30"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/0 via-brand-black/0 to-brand-black"></div>
    </div>
  );
};