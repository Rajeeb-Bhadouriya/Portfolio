import React from 'react';
import { EDUCATION } from '../constants';
import { GlassCard } from './GlassCard';
import { GraduationCap, Calendar } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
          <GraduationCap size={24} />
        </div>
        <h2 className="text-3xl font-bold text-white">Education</h2>
      </div>

      <div className="space-y-6">
        {EDUCATION.map((item, index) => (
          <GlassCard key={index} className="p-8 hover:border-blue-500/30 group">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  {item.degree}
                </h3>
                <p className="text-lg text-blue-200 mt-1">{item.institution}</p>
              </div>
              <div className="flex items-center text-sm text-gray-400 bg-black/20 px-3 py-1 rounded-full w-fit">
                <Calendar size={14} className="mr-2" />
                {item.year}
              </div>
            </div>
            {item.description && (
              <p className="text-gray-400 leading-relaxed border-t border-white/5 pt-4 mt-2">
                {item.description}
              </p>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
};