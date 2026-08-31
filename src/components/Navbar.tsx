import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { Sparkles, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-2' : 'py-6'}`}>
      <div className={`max-w-7xl mx-auto px-8 py-4 flex justify-between items-center transition-all duration-500 ${isScrolled ? 'bg-background/90 shadow-xl backdrop-blur-2xl rounded-full mx-4 md:mx-auto' : 'bg-background/60 backdrop-blur-2xl rounded-b-3xl'}`}>
        <div className="text-2xl font-black tracking-tighter text-on-surface flex items-center gap-2 group cursor-pointer">
          <Sparkles className="text-primary group-hover:rotate-12 transition-transform" size={28} />
          Gourav Mewara
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['Home', 'Work', 'About', 'Services', 'Experience'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link font-bold relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full text-on-surface-variant hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <button 
            onClick={() => {
              console.log('💼 Hire Me clicked');
              const contactSection = document.querySelector('#contact');
              contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="signature-gradient text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 active:scale-95 transition-all animate-gradient-shift"
          >
            Hire Me
          </button>
        </div>

        <button className="md:hidden text-on-surface" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-primary/10 p-8 flex flex-col gap-6 md:hidden"
          >
            {['Home', 'Work', 'About', 'Services', 'Experience'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-2xl font-black text-on-surface"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => {
                console.log('💼 Hire Me clicked (mobile)');
                const contactSection = document.querySelector('#contact');
                contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setIsMobileMenuOpen(false);
              }}
              className="signature-gradient text-white px-8 py-4 rounded-full font-bold text-xl"
            >
              Hire Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
