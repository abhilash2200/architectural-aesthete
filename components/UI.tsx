import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Button: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'outline'; onClick?: () => void; to?: string; className?: string }> = ({ children, variant = 'primary', onClick, to, className = '' }) => {
  const baseClasses = "inline-flex items-center gap-2 px-8 py-4 text-xs font-display font-bold tracking-[0.2em] uppercase transition-all duration-300";
  const variants = {
    primary: "bg-gold text-obsidian hover:bg-white",
    outline: "border border-gold text-gold hover:bg-gold hover:text-obsidian"
  };

  const content = (
    <>
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${variants[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
};

export const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-16 md:mb-24">
    {subtitle && <span className="block text-gold text-xs font-display font-bold tracking-[0.2em] mb-4 uppercase">{subtitle}</span>}
    <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-light tracking-tight leading-tight">
      {title}
    </h2>
    <div className="w-24 h-[1px] bg-gold mt-8"></div>
  </div>
);

export const Reveal: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export const ImageWithSkeleton: React.FC<{
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}> = ({ src, alt, className = "", containerClassName = "", priority = false }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-stone/20 ${containerClassName}`}>
      {/* Skeleton Overlay */}
      <div 
         className={`absolute inset-0 bg-stone/50 animate-pulse z-10 transition-opacity duration-500 ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      />
      
      <img
        src={src}
        alt={alt}
        className={`${className} transition-opacity duration-700 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setIsLoaded(true)}
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
};