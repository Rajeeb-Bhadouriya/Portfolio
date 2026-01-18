import React from 'react';
import { SKILLS } from '../constants';
import { GlassCard } from './GlassCard';
import { Cpu } from 'lucide-react';

export const Skills: React.FC = () => {
  // Group skills by category for better layout
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-10 justify-center md:justify-start">
        <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
          <Cpu size={24} />
        </div>
        <h2 className="text-3xl font-bold text-white">Technical Proficiency</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Render "Core" skills first as they are most important for CSE */}
        <GlassCard className="p-6 col-span-1 md:col-span-2 lg:col-span-1" hoverEffect>
          <h3 className="text-xl font-bold mb-6 text-purple-300 border-b border-white/10 pb-2">
             Core Concepts
          </h3>
          <div className="space-y-6">
            {SKILLS.filter(s => s.category === 'Core').map((skill) => (
               <div key={skill.name}>
                 <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-200 flex items-center gap-2">
                        {skill.icon && <skill.icon size={16} className="text-purple-400"/>}
                        {skill.name}
                    </span>
                    <span className="text-sm text-gray-400">{skill.level}%</span>
                 </div>
                 <div className="h-2 w-full bg-gray-700/50 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                    />
                 </div>
               </div>
            ))}
          </div>
        </GlassCard>

        {/* Other skills in smaller cards */}
        {categories.filter(c => c !== 'Core').map((category) => (
          <GlassCard key={category} className="p-6" hoverEffect>
             <h3 className="text-xl font-bold mb-6 text-blue-300 border-b border-white/10 pb-2">
                {category}
             </h3>
             <div className="flex flex-wrap gap-3">
               {SKILLS.filter(s => s.category === category).map((skill) => (
                 <div 
                    key={skill.name} 
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-gray-300 transition-colors flex items-center gap-2 cursor-default"
                 >
                   {skill.icon && <skill.icon size={14} className="text-gray-400"/>}
                   {skill.name}
                 </div>
               ))}
             </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};