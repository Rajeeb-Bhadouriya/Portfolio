import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../constants';
import { GlassCard } from './GlassCard';

export const Hero: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center text-center space-y-8 relative">
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-600/30 rounded-full blur-[100px] -z-10" />

      <GlassCard className="p-10 md:p-14 max-w-4xl w-full flex flex-col items-center">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 p-1 mb-6 shadow-2xl">
          <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden relative">
             {/* Placeholder for Profile Image if real one isn't available, using a cool gradient/initials or picsum */}
             <img 
               src="https://picsum.photos/400/400?grayscale" 
               alt={PROFILE.name} 
               className="w-full h-full object-cover"
             />
          </div>
        </div>

        <h2 className="text-blue-400 font-medium tracking-wider uppercase text-sm mb-2">Hello, I'm</h2>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
          {PROFILE.name}
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light mb-6">
          {PROFILE.role}
        </p>
        
        <p className="max-w-2xl text-gray-400 leading-relaxed mb-8">
          {PROFILE.about}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="#projects" 
            className="group px-8 py-3 bg-white text-gray-900 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            View Work
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <button 
            className="group px-8 py-3 bg-white/5 border border-white/10 text-white rounded-full font-medium flex items-center gap-2 hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            Download CV
            <Download size={18} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </GlassCard>
    </div>
  );
};