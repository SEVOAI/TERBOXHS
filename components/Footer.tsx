
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-900 py-12 mt-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-black tracking-tighter text-white">
          TER<span className="text-red-600">BOX</span>
        </h2>
      </div>
    </footer>
  );
};
