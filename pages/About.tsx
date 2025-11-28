import React from 'react';
import { Reveal, SectionTitle } from '../components/UI';

export const About = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-obsidian min-h-screen">
       <div className="max-w-7xl mx-auto">
         
         <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <Reveal>
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-gold"></div>
                <img 
                  src="https://picsum.photos/id/1005/800/1000?grayscale" 
                  alt="Architect Portrait" 
                  className="w-full h-auto grayscale object-cover"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-gold"></div>
              </div>
            </Reveal>
            
            <Reveal>
              <div>
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">The Studio</span>
                <h1 className="text-5xl md:text-7xl font-serif text-white mb-10 leading-none">
                  Sculpting <br/><span className="italic text-gray-400">Silence</span>
                </h1>
                <div className="space-y-6 text-gray-400 font-light text-lg leading-relaxed">
                  <p>
                    Founded in 2023, AESTHETE is an architectural studio dedicated to the pursuit of pure form and material honesty. We believe that true luxury lies not in excess, but in the precise curation of space, light, and silence.
                  </p>
                  <p>
                    Our work spans continents, yet remains rooted in a singular philosophy: that architecture should be a quiet backdrop for life, enhancing the human experience without overwhelming it.
                  </p>
                  <p>
                    We collaborate closely with artisans and master craftsmen to ensure that every texture, joinery, and shadow is intentional.
                  </p>
                </div>
                
                <div className="mt-12 grid grid-cols-3 gap-8 border-t border-stone pt-8">
                  <div>
                    <span className="block text-4xl font-serif text-white mb-2">15+</span>
                    <span className="text-xs text-gold uppercase tracking-widest">Years Experience</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-serif text-white mb-2">42</span>
                    <span className="text-xs text-gold uppercase tracking-widest">Projects Completed</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-serif text-white mb-2">08</span>
                    <span className="text-xs text-gold uppercase tracking-widest">Design Awards</span>
                  </div>
                </div>
              </div>
            </Reveal>
         </section>
         
         <Reveal>
           <SectionTitle title="Our Approach" subtitle="Methodology" />
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {[
               { title: "Context", desc: "We begin by listening to the land. Every site has a voice, a history, and a unique light." },
               { title: "Material", desc: "We favor materials that age gracefully—stone, wood, concrete—creating buildings that grow more beautiful with time." },
               { title: "Detail", desc: "God is in the details. From the tactile feel of a door handle to the alignment of floorboards." }
             ].map((item, i) => (
               <div key={i} className="border-t border-stone pt-8">
                 <span className="text-gold text-4xl font-serif mb-4 block">0{i+1}</span>
                 <h3 className="text-xl text-white mb-4 uppercase tracking-widest">{item.title}</h3>
                 <p className="text-gray-500">{item.desc}</p>
               </div>
             ))}
           </div>
         </Reveal>

       </div>
    </div>
  );
};