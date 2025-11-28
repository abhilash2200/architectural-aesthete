import React from 'react';
import { SectionTitle, Reveal } from '../components/UI';
import { SERVICES } from '../constants';
import { Icons } from '../components/Icons';

export const Services = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-obsidian min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Reveal>
           <h1 className="text-5xl md:text-8xl font-serif text-white font-thin mb-16 text-center">SERVICES</h1>
        </Reveal>

        <div className="grid grid-cols-1 gap-4">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id}>
              <div className="group border border-stone p-8 md:p-12 hover:border-gold transition-all duration-500 bg-charcoal/30">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex items-start gap-6">
                    <span className="text-gold/50 font-serif text-4xl">0{index + 1}</span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
                      <p className="text-gray-400 max-w-xl leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-10 group-hover:translate-x-0">
                     <Icons.ArrowRight className="text-gold" size={32} strokeWidth={1} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        
        <div className="mt-32">
          <Reveal>
             <div className="bg-sand/5 p-12 md:p-24 text-center border border-stone">
               <h3 className="text-3xl md:text-5xl font-serif text-white mb-6">Have a vision in mind?</h3>
               <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
                 Whether it's a private residence, a boutique hotel, or a cultural institution, we are ready to bring your vision to life with precision and passion.
               </p>
               <a href="/contact" className="inline-block border border-gold text-gold px-12 py-4 hover:bg-gold hover:text-black transition-colors uppercase tracking-widest text-sm font-bold">
                 Start a Conversation
               </a>
             </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};