import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brush, Settings2 } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const phrases = ["inspires wonder.", "creates impact.", "moves souls."];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    const rotateXValue = -((y - centerY) / centerY) * 20;
    const rotateYValue = ((x - centerX) / centerX) * 20;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotateX(0);
    setRotateY(0);
  };

  useEffect(() => {
    const current = phrases[phraseIdx];
    const timeout = setTimeout(() => {
      if (isDeleting) {
        setText(current.substring(0, charIdx - 1));
        setCharIdx(charIdx - 1);
        if (charIdx === 1) {
          setIsDeleting(false);
          setPhraseIdx((phraseIdx + 1) % phrases.length);
        }
      } else {
        setText(current.substring(0, charIdx + 1));
        setCharIdx(charIdx + 1);
        if (charIdx === current.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    }, isDeleting ? 50 : 150);
    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, phraseIdx]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 lg:px-20 overflow-hidden bg-surface" id="home">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary-container/20 blur-[120px] rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, -50, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-[10%] -right-[5%] w-[50%] h-[50%] bg-tertiary-container/20 blur-[100px] rounded-full"
        />
      </div>

      <div className="container mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <div className="text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-white/60 backdrop-blur-xl rounded-full border border-white/30 shadow-sm"
            >
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant">Creative Portfolio {new Date().getFullYear()}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-headline text-6xl md:text-8xl lg:text-9xl font-black text-on-surface mb-6 leading-[0.85] tracking-tight"
            >
              Visionary <br />
              <span className="text-primary italic relative">
                Artistry
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary-container/40 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 0 100 5 L 100 10 L 0 10 Z" fill="currentColor" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 font-medium leading-relaxed"
            >
              Crafting immersive digital experiences where every pixel tells a story and every motion <span className="italic text-primary font-bold">{text}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-5"
            >
              <button 
                onClick={() => {
                  console.log('✨ Explore Work clicked');
                  const portfolioSection = document.querySelector('#portfolio');
                  portfolioSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group relative px-10 py-5 bg-on-surface text-surface rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-on-surface/10">
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10 group-hover:text-white transition-colors">Explore Work</span>
              </button>
              <button 
                onClick={() => {
                  console.log('🎨 The Studio clicked');
                  const aboutSection = document.querySelector('#about');
                  aboutSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-10 py-5 bg-white/50 backdrop-blur-md text-on-surface rounded-2xl font-bold text-lg border border-on-surface/5 hover:bg-white transition-all hover:shadow-lg">
                The Studio
              </button>
            </motion.div>
          </div>

          {/* Right Column: Featured Image */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovering ? 1.05 : 1}, ${isHovering ? 1.05 : 1}, 1)`,
                transition: isHovering ? 'none' : 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                transformStyle: 'preserve-3d'
              }}
              className="relative group cursor-pointer"
            >
              {/* Glass Card Background */}
              <div 
                style={{
                  transform: 'translateZ(-40px) rotate(-6deg)',
                  transformStyle: 'preserve-3d'
                }}
                className="absolute inset-0 bg-white/20 backdrop-blur-2xl rounded-[40px] scale-105 border border-white/30 -z-10 group-hover:rotate-0 transition-transform duration-700" 
              />
              
              {/* Main Image Container */}
              <div 
                style={{
                  transform: 'translateZ(20px)',
                  transformStyle: 'preserve-3d'
                }}
                className="relative overflow-hidden rounded-[32px] border-4 border-white shadow-2xl shadow-black/20"
              >
                <img 
                  src="/assets/maker-photo.png" 
                  alt="Cinestroke Featured Art" 
                  className="w-72 h-96 md:w-96 md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Floating Decorative Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  transform: 'translateZ(60px)',
                  transformStyle: 'preserve-3d'
                }}
                className="absolute -top-10 -right-10 w-24 h-24 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl flex items-center justify-center p-5 border border-white/50"
              >
                <Sparkles className="text-primary" size={40} />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                style={{
                  transform: 'translateZ(40px)',
                  transformStyle: 'preserve-3d'
                }}
                className="absolute -bottom-8 -left-8 px-6 py-4 bg-on-surface/90 backdrop-blur-xl text-surface rounded-2xl shadow-2xl border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                  <span className="text-xs font-bold tracking-wider uppercase">Artist Profile</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative Icons behind image */}
            <Brush className="absolute -top-20 -left-20 text-primary-container opacity-20 -rotate-45" size={200} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
