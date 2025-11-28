import React from 'react';
import { Reveal } from '../components/UI';
import { ARTICLES } from '../constants';

export const Insights = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-obsidian min-h-screen">
      <div className="max-w-[1800px] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-stone pb-8">
            <h1 className="text-5xl md:text-8xl font-serif text-white font-thin">INSIGHTS</h1>
            <p className="text-gray-400 text-sm tracking-widest uppercase mt-6 md:mt-0">
              Thoughts on Architecture & Design
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {ARTICLES.map((article) => (
            <Reveal key={article.id}>
              <article className="group cursor-pointer">
                <div className="overflow-hidden aspect-[4/3] mb-6">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex gap-4 items-center text-xs text-gold uppercase tracking-widest mb-3">
                  <span>{article.category}</span>
                  <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                  <span className="text-gray-500">{article.date}</span>
                </div>
                <h2 className="text-2xl font-serif text-white group-hover:text-gold transition-colors mb-3 leading-tight">
                  {article.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="mt-6 inline-block border-b border-transparent group-hover:border-gold pb-1 text-xs text-white uppercase tracking-widest transition-all">
                  Read Article
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};