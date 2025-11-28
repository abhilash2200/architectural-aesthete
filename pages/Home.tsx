import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '../components/Icons';
import { Button, SectionTitle, Reveal } from '../components/UI';
import { PROJECTS, SERVICES } from '../constants';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Use first 5 projects for the carousel
  const heroProjects = PROJECTS.slice(0, 5);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroProjects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroProjects.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + heroProjects.length) % heroProjects.length);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-obsidian">
      {/* Background Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img 
            src={heroProjects[currentIndex].image} 
            alt={heroProjects[currentIndex].title} 
            className="w-full h-full object-cover grayscale opacity-90"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-9xl font-serif font-thin text-white tracking-tight mb-8"
        >
          DESIGNING <br/> <span className="italic font-normal">TIMELESS</span> <br/> LUXURY SPACES
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center pointer-events-auto"
        >
          <Button variant="primary" to="/portfolio">View Projects</Button>
          <Button variant="outline" to="/contact">Get in Touch</Button>
        </motion.div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-12 right-6 md:right-12 z-30 flex gap-4 pointer-events-auto">
        <button 
          onClick={prevSlide}
          className="p-3 border border-white/20 hover:border-gold hover:bg-gold hover:text-obsidian transition-all rounded-full bg-black/20 backdrop-blur-sm text-white group"
          aria-label="Previous Slide"
        >
          <Icons.ChevronLeft size={20} className="group-hover:scale-110 transition-transform" />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 border border-white/20 hover:border-gold hover:bg-gold hover:text-obsidian transition-all rounded-full bg-black/20 backdrop-blur-sm text-white group"
          aria-label="Next Slide"
        >
          <Icons.ChevronRight size={20} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Project Label Indicator */}
      <div className="absolute bottom-12 left-6 md:left-12 z-30 text-white/60 text-xs tracking-widest uppercase hidden md:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
             <span className="text-gold font-bold">0{currentIndex + 1}</span> 
             <span className="h-[1px] w-12 bg-white/20"></span>
             <span>{heroProjects[currentIndex].title}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce pointer-events-none z-20"
      >
        <Icons.ArrowRight className="rotate-90 text-gold" size={24} />
      </motion.div>
    </section>
  );
};

const ProjectPreview = () => (
  <section className="py-24 md:py-32 px-6 md:px-12 bg-obsidian">
    <div className="max-w-[1800px] mx-auto">
      <Reveal>
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-4">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white">Our Signature<br/>Projects</h2>
          </div>
          <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-white hover:text-gold transition-colors text-sm tracking-widest uppercase border-b border-transparent hover:border-gold pb-1">
            View All <Icons.ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {PROJECTS.slice(0, 3).map((project, idx) => (
          <Reveal key={project.id}>
            <Link to={`/portfolio/${project.slug}`} className="group block cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
              </div>
              <div className="flex justify-between items-start border-t border-stone pt-4 group-hover:border-gold transition-colors duration-300">
                <div>
                  <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors duration-300">{project.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{project.location}</p>
                </div>
                <span className="text-gray-600 text-xs tracking-widest">{project.year}</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      
      <div className="mt-12 text-center md:hidden">
         <Link to="/portfolio" className="inline-flex items-center gap-2 text-white hover:text-gold transition-colors text-sm tracking-widest uppercase border-b border-white hover:border-gold pb-1">
            View All <Icons.ArrowRight size={16} />
          </Link>
      </div>
    </div>
  </section>
);

const ServicesPreview = () => (
  <section className="py-24 md:py-32 bg-charcoal px-6 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <Reveal>
          <div>
            <SectionTitle title="Holistic Design Philosophy" subtitle="Services" />
            <p className="text-gray-400 leading-relaxed text-lg font-light max-w-md">
              We approach every project as a unique narrative, weaving together architecture, interior design, and landscape into a seamless, luxurious experience.
            </p>
            <div className="mt-12">
              <Button variant="outline" to="/services">Explore Services</Button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id}>
              <div className="border border-stone hover:border-gold p-8 transition-colors duration-300 group h-full flex flex-col justify-between">
                <div>
                  <div className="text-gold mb-6 opacity-80 group-hover:opacity-100 transition-opacity">
                    {/* Icon placeholder logic */}
                    {service.icon === 'ruler' && <Icons.Ruler size={32} strokeWidth={1} />}
                    {service.icon === 'home' && <Icons.Home size={32} strokeWidth={1} />}
                    {service.icon === 'box' && <Icons.Box size={32} strokeWidth={1} />}
                    {service.icon === 'layers' && <Icons.Layers size={32} strokeWidth={1} />}
                  </div>
                  <h3 className="text-xl font-serif text-white mb-4">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonial = () => (
  <section className="py-24 bg-obsidian px-6 md:px-12 border-y border-stone">
    <div className="max-w-4xl mx-auto text-center">
      <Reveal>
        <Icons.Ruler className="mx-auto text-gold mb-8 opacity-50" size={40} strokeWidth={0.5} />
        <blockquote className="text-2xl md:text-4xl font-serif italic text-white leading-relaxed mb-10">
          "Aesthete transformed our vision into a tangible reality that exceeded every expectation. The attention to shadow, light, and material is simply poetic."
        </blockquote>
        <div className="text-sm tracking-[0.2em] uppercase text-gold">
          Jonathan & Sarah Miller
        </div>
        <div className="text-xs text-gray-500 mt-2">Private Residential Client, Zurich</div>
      </Reveal>
    </div>
  </section>
);

export const Home = () => {
  return (
    <>
      <Hero />
      <ProjectPreview />
      <ServicesPreview />
      <Testimonial />
    </>
  );
};
