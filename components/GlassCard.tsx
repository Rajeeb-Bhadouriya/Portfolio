import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  hoverEffect = false 
}) => {
  return (
    <div 
      className={`
        relative overflow-hidden
        bg-white/10 
        backdrop-blur-md 
        border border-white/20 
        shadow-xl 
        rounded-2xl 
        text-white
        transition-all duration-300 ease-in-out
        ${hoverEffect ? 'hover:bg-white/15 hover:scale-[1.02] hover:shadow-2xl hover:border-white/30' : ''}
        ${className}
      `}
    >
      {/* Glossy reflection effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};