import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '../components/Icons';
import { Reveal, ImageWithSkeleton } from '../components/UI';
import { PROJECTS, PROJECT_DETAILS } from '../constants';

// Minimal Markdown parser component to avoid heavy external dependencies
const MarkdownText: React.FC<{ content: string }> = ({ content }) => {
  if (!content) return null;
  
  const blocks = content.split('\n\n');

  const parseInline = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-normal">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={i} className="text-gray-300 not-italic">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };
  
  return (
    <div className="prose prose-invert prose-lg max-w-none">
      {blocks.map((block, index) => {
        const lines = block.split('\n').filter(l => l.trim() !== '');
        if (lines.length === 0) return null;

        const firstLine = lines[0].trim();
        const isUnorderedList = firstLine.startsWith('- ') || firstLine.startsWith('* ');
        const isOrderedList = /^\d+\.\s/.test(firstLine);

        if (isUnorderedList) {
          return (
            <ul key={index} className="list-disc pl-5 space-y-2 mb-6 text-gray-400 font-light marker:text-gold">
              {lines.map((line, i) => (
                <li key={i} className="pl-2">
                    {parseInline(line.replace(/^[-*]\s+/, ''))}
                </li>
              ))}
            </ul>
          );
        }

        if (isOrderedList) {
          return (
            <ol key={index} className="list-decimal pl-5 space-y-2 mb-6 text-gray-400 font-light marker:text-gold">
              {lines.map((line, i) => (
                <li key={i} className="pl-2">
                    {parseInline(line.replace(/^\d+\.\s+/, ''))}
                </li>
              ))}
            </ol>
          );
        }
        
        return (
          <p key={index} className="text-gray-400 font-light leading-relaxed text-lg mb-6">
            {lines.map((line, i) => (
              <React.Fragment key={i}>
                {parseInline(line)}
                {i < lines.length - 1 && ' '}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
};

export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const basicInfo = PROJECTS.find(p => p.slug === slug);
  const detailInfo = slug ? PROJECT_DETAILS[slug] : null;

  // SEO: Update page title dynamically
  useEffect(() => {
    if (basicInfo) {
      document.title = `${basicInfo.title} | AESTHETE`;
    }
  }, [basicInfo]);

  if (!basicInfo || !detailInfo) {
    return (
      <div className="h-screen flex items-center justify-center bg-obsidian text-white">
        <div className="text-center">
          <h1 className="text-6xl font-serif mb-4">404</h1>
          <p className="text-gray-500 mb-8">Project not found.</p>
          <Link to="/portfolio" className="text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-colors">
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [basicInfo.image, ...(detailInfo.images || [])];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <div className="bg-obsidian min-h-screen text-white">
      {/* Hero Carousel */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/30 z-10"></div>
            <ImageWithSkeleton 
              src={allImages[currentImageIndex]} 
              alt={`${basicInfo.title} - View ${currentImageIndex + 1}`} 
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
              priority={true}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 z-20 flex flex-col justify-end pb-24 px-6 md:px-12 pointer-events-none">
          <div className="max-w-[1800px] mx-auto w-full">
            <Reveal>
              <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif font-thin mb-4 leading-none">
                {basicInfo.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide max-w-2xl">
                {basicInfo.location} — {basicInfo.year}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-12 right-6 md:right-12 z-30 flex gap-4 pointer-events-auto">
          <button 
            onClick={prevImage}
            className="p-4 border border-white/20 hover:border-gold hover:bg-gold hover:text-obsidian transition-all rounded-full bg-black/20 backdrop-blur-sm group"
          >
            <Icons.ChevronLeft size={24} className="group-hover:scale-110 transition-transform" />
          </button>
          <button 
            onClick={nextImage}
            className="p-4 border border-white/20 hover:border-gold hover:bg-gold hover:text-obsidian transition-all rounded-full bg-black/20 backdrop-blur-sm group"
          >
            <Icons.ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          {/* Main Content */}
          <div className="lg:w-2/3 space-y-24">
            {/* Concept Section */}
            <Reveal>
              <div id="concept">
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">01 — Concept</span>
                <MarkdownText content={detailInfo.concept} />
              </div>
            </Reveal>

            {/* Materials Section */}
            <Reveal>
              <div id="materials">
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">02 — Materiality</span>
                <p className="text-gray-400 font-light leading-relaxed text-lg mb-8">
                  {detailInfo.materials}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  {detailInfo.materialImages && detailInfo.materialImages.length > 0 ? (
                    detailInfo.materialImages.map((img, idx) => (
                      <div key={idx} className="aspect-square bg-stone relative group overflow-hidden">
                        <ImageWithSkeleton
                          src={img}
                          alt={`Material ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          containerClassName="w-full h-full bg-stone"
                        />
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-600 text-sm">Material gallery unavailable.</p>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Floor Plans */}
            <Reveal>
              <div id="plans">
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">03 — Plans</span>
                <div className="bg-white/5 p-8 border border-stone/50 hover:border-gold/50 transition-colors">
                  <ImageWithSkeleton 
                    src={detailInfo.floorPlan} 
                    alt="Floor Plan" 
                    className="w-full h-auto opacity-80 invert"
                    containerClassName="w-full"
                  />
                  <div className="text-center mt-4 text-xs text-gray-500 tracking-widest uppercase">Ground Floor Plan</div>
                </div>
              </div>
            </Reveal>
            
            {/* 3D Renders / Additional Imagery */}
             <Reveal>
              <div id="renders">
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">04 — Visuals</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {detailInfo.images.map((img, idx) => (
                     <div key={idx} className="overflow-hidden">
                       <ImageWithSkeleton
                          src={img}
                          alt={`Render ${idx + 1}`}
                          className="w-full h-auto grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700 cursor-pointer"
                          containerClassName="w-full"
                       />
                     </div>
                   ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <Reveal>
                <div className="border-t border-stone py-8">
                  <h3 className="text-2xl font-serif text-white mb-8">Project Details</h3>
                  
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-4">
                      <span className="text-gray-500 text-sm uppercase tracking-widest">Client</span>
                      <span className="text-white text-sm text-right">{detailInfo.client}</span>
                    </div>
                    <div className="border-b border-stone/30 w-full"></div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <span className="text-gray-500 text-sm uppercase tracking-widest">Location</span>
                      <span className="text-white text-sm text-right">{basicInfo.location}</span>
                    </div>
                    <div className="border-b border-stone/30 w-full"></div>

                    <div className="grid grid-cols-2 gap-4">
                      <span className="text-gray-500 text-sm uppercase tracking-widest">Year</span>
                      <span className="text-white text-sm text-right">{basicInfo.year}</span>
                    </div>
                    <div className="border-b border-stone/30 w-full"></div>

                    <div className="grid grid-cols-2 gap-4">
                      <span className="text-gray-500 text-sm uppercase tracking-widest">Area</span>
                      <span className="text-white text-sm text-right">{detailInfo.area}</span>
                    </div>
                    <div className="border-b border-stone/30 w-full"></div>

                    <div className="grid grid-cols-2 gap-4">
                      <span className="text-gray-500 text-sm uppercase tracking-widest">Status</span>
                      <span className="text-white text-sm text-right">{detailInfo.status}</span>
                    </div>
                    <div className="border-b border-stone/30 w-full"></div>

                    <div className="grid grid-cols-2 gap-4">
                      <span className="text-gray-500 text-sm uppercase tracking-widest">Team</span>
                      <span className="text-white text-sm text-right">{detailInfo.team}</span>
                    </div>
                  </div>
                  
                  <div className="mt-16">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Share Project</p>
                     <div className="flex gap-4">
                       <Icons.Linkedin size={20} className="text-white hover:text-gold transition-colors cursor-pointer" />
                       <Icons.Twitter size={20} className="text-white hover:text-gold transition-colors cursor-pointer" />
                       <Icons.Mail size={20} className="text-white hover:text-gold transition-colors cursor-pointer" />
                     </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
        
        {/* Next Project Nav */}
        <div className="mt-32 pt-16 border-t border-stone flex justify-between items-center">
           <Link to="/portfolio" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm tracking-widest uppercase">
             <Icons.ArrowRight className="rotate-180" size={16} /> Back to Grid
           </Link>
           {/* Logic to find next project could be added here, for now simpler link */}
        </div>
      </div>
    </div>
  );
};