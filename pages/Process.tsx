import React from 'react';
import { SectionTitle, Reveal } from '../components/UI';
import { motion } from 'framer-motion';

const steps = [
  { title: "Consultation", desc: "Understanding your vision, site analysis, and feasibility studies." },
  { title: "Concept Design", desc: "Initial sketches, mood boards, and spatial planning." },
  { title: "Development", desc: "Refining details, material selection, and 3D visualization." },
  { title: "Documentation", desc: "Technical drawings and regulatory approvals." },
  { title: "Construction", desc: "On-site supervision and quality control." },
  { title: "Handover", desc: "Final styling and key delivery." }
];

export const Process = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-obsidian min-h-screen">
      <div className="max-w-5xl mx-auto">
        <Reveal>
           <h1 className="text-5xl md:text-8xl font-serif text-white font-thin mb-24 text-center">THE PROCESS</h1>
        </Reveal>

        <div className="relative border-l border-gold/30 ml-4 md:ml-1/2 md:pl-0">
          {steps.map((step, index) => (
            <div key={index} className="mb-20 md:mb-32 relative pl-12 md:pl-0">
               {/* Dot */}
               <motion.div 
                 initial={{ scale: 0 }}
                 whileInView={{ scale: 1 }}
                 viewport={{ once: true }}
                 className="absolute left-[-5px] top-2 w-2.5 h-2.5 bg-gold rounded-full"
               ></motion.div>
               
               <Reveal>
                 <div className={`md:flex items-start gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                   
                   {/* Spacer for layout centering on desktop */}
                   <div className="hidden md:block md:w-1/2"></div>
                   
                   {/* Content */}
                   <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                     <span className="text-gold text-xs tracking-widest uppercase mb-2 block">Phase 0{index + 1}</span>
                     <h3 className="text-3xl font-serif text-white mb-4">{step.title}</h3>
                     <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                   </div>
                   
                 </div>
               </Reveal>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};