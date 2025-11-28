import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/UI';
import { PROJECTS } from '../constants';

export const Portfolio = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-obsidian min-h-screen">
      <div className="max-w-[1800px] mx-auto">
        <Reveal>
          <div className="mb-20 text-center">
            <h1 className="text-5xl md:text-8xl font-serif text-white font-thin mb-6">PORTFOLIO</h1>
            <p className="text-gray-400 text-sm tracking-widest max-w-xl mx-auto">
              A CURATED SELECTION OF OUR MOST DEFINING WORK ACROSS THE GLOBE.
            </p>
          </div>
        </Reveal>
        
        {/* Simple Masonry Layout using CSS Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id}>
              <Link to={`/portfolio/${project.slug}`} className="break-inside-avoid mb-8 group cursor-pointer block">
                <div className="relative overflow-hidden mb-4">
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                    <span className="text-white border border-gold px-6 py-2 text-xs tracking-widest uppercase">View Project</span>
                  </div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                  />
                </div>
                <div className="flex justify-between items-baseline border-b border-stone pb-2 group-hover:border-gold transition-colors">
                   <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors">{project.title}</h3>
                   <span className="text-xs text-gray-500">{project.category}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};