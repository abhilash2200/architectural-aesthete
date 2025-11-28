import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icons } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/process', label: 'Process' },
    { href: '/insights', label: 'Insights' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'py-4 bg-obsidian/85 backdrop-blur-md border-b border-white/5 shadow-2xl' 
            : 'py-8 mix-blend-difference'
        }`}
      >
        <Link 
          to="/" 
          className={`text-2xl font-display tracking-[0.15em] font-bold z-50 transition-colors duration-300 ${isScrolled ? 'text-white hover:text-gold' : 'text-white'}`}
        >
          AESTHETE
        </Link>
        
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className={`z-50 p-2 transition-colors duration-300 ${isScrolled ? 'text-white hover:text-gold' : 'text-white'}`}
          aria-label="Toggle Menu"
        >
          {isOpen ? <Icons.X size={32} strokeWidth={1} /> : <Icons.Menu size={32} strokeWidth={1} />}
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-obsidian/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {links.map((link, idx) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-4xl md:text-6xl font-serif text-white hover:text-gold transition-colors duration-300 tracking-wide"
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + idx * 0.1 }}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              ))}
            </nav>
            <div className="absolute bottom-12 text-xs font-display text-gold tracking-[0.3em]">
              EST. 2023 • BERLIN / TOKYO
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="bg-obsidian pt-24 pb-12 px-6 md:px-12 border-t border-stone">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
      <div className="col-span-1 md:col-span-1">
        <h4 className="text-2xl font-display tracking-widest mb-6 text-white font-bold">AESTHETE</h4>
        <p className="text-gray-400 text-sm leading-relaxed font-light">
          Architectural excellence redefined for the modern era. Creating spaces that breathe, inspire, and endure.
        </p>
      </div>
      
      <div>
        <h5 className="text-gold text-xs font-display font-bold tracking-[0.2em] mb-6 uppercase">Contact</h5>
        <div className="flex flex-col gap-2 text-gray-400 text-sm font-light">
          <p>hello@aesthete.com</p>
          <p>+49 176 1234 5678</p>
        </div>
      </div>

      <div>
        <h5 className="text-gold text-xs font-display font-bold tracking-[0.2em] mb-6 uppercase">Studio</h5>
        <div className="flex flex-col gap-2 text-gray-400 text-sm font-light">
          <p>Friedrichstraße 123</p>
          <p>10117 Berlin</p>
          <p>Germany</p>
        </div>
      </div>

      <div>
        <h5 className="text-gold text-xs font-display font-bold tracking-[0.2em] mb-6 uppercase">Social</h5>
        <div className="flex gap-4">
          <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Icons.Instagram size={20} strokeWidth={1.5} /></a>
          <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Icons.Linkedin size={20} strokeWidth={1.5} /></a>
          <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Icons.Twitter size={20} strokeWidth={1.5} /></a>
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-stone text-[10px] text-gray-600 tracking-[0.2em] font-display uppercase">
      <p>&copy; 2023 AESTHETE ARCHITECTS. ALL RIGHTS RESERVED.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <a href="#" className="hover:text-gold transition-colors">PRIVACY</a>
        <a href="#" className="hover:text-gold transition-colors">IMPRINT</a>
      </div>
    </div>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-obsidian text-white selection:bg-gold selection:text-black">
      <Navigation />
      <main className="w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
};