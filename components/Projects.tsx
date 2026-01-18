import React from 'react';
import { PROJECTS } from '../constants';
import { GlassCard } from './GlassCard';
import { Briefcase, Github, ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-12 justify-center">
        <div className="p-3 rounded-lg bg-green-500/20 text-green-400">
          <Briefcase size={24} />
        </div>
        <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <GlassCard key={index} className="flex flex-col h-full group" hoverEffect>
            {/* Image Container */}
            <div className="h-48 w-full overflow-hidden border-b border-white/10 relative">
              <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4 flex-grow">
                {project.description}
              </p>

              <div className="space-y-4">
                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-xs font-medium px-2 py-1 rounded bg-white/5 text-gray-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <Github size={16} className="mr-2" />
                      Code
                    </a>
                  )}
                  {project.link && project.link !== '#' && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};