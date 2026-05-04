import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brush, Settings2 } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const phrases = ["inspires wonder.", "creates impact.", "moves souls."];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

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
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden" id="home">
      {/* Background Blobs */}
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-64 h-64 bg-primary-container/30 blur-3xl rounded-full"
      />
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-tertiary-container/30 blur-3xl rounded-full"
      />

      <div className="container mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 mb-8 px-5 py-2 bg-white/40 backdrop-blur-md rounded-full border border-white/20 shadow-sm"
        >
          <Settings2 className="text-primary animate-spin" style={{ animationDuration: '3s' }} size={16} />
          <span className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">Defining the Digital Edge</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-headline text-7xl md:text-9xl font-extrabold text-on-surface mb-8 leading-[0.9] tracking-tighter"
        >
          Visionary <br />
          <span className="text-primary italic inline-block hover:scale-110 transition-transform cursor-default">Artistry</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-on-surface-variant max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
        >
          Where every pixel tells a story and every motion <span className="italic text-primary border-b-2 border-primary-container">{text}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="signature-gradient text-white px-12 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-primary/40 hover:-translate-y-1 transition-all animate-gradient-shift">
            Explore Work
          </button>
          <button className="bg-surface-container-highest/50 backdrop-blur-md text-on-surface px-12 py-5 rounded-full font-bold text-lg border border-white/20 hover:bg-white/80 transition-all">
            The Studio
          </button>
        </motion.div>
      </div>

      {/* Decorative Icons */}
      <div className="absolute top-1/3 left-[15%] opacity-10 pointer-events-none">
        <Brush size={120} className="-rotate-12" />
      </div>
      <div className="absolute bottom-1/4 right-[10%] opacity-10 pointer-events-none">
        <Sparkles size={140} className="rotate-12" />
      </div>
    </section>
  );
};

export default Hero;
