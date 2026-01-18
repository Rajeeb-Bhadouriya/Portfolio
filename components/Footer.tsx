import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 text-center text-gray-500 text-sm border-t border-white/5 backdrop-blur-sm bg-black/20">
      <div className="container mx-auto px-4">
        <p>© {new Date().getFullYear()} Rajeeb Singh Bhadouriya. All rights reserved.</p>
        <p className="mt-2">Built with React & Tailwind CSS</p>
      </div>
    </footer>
  );
};