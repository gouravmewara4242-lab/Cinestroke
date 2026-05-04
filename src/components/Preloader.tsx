import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Brush } from 'lucide-react';

const Preloader = () => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 2 }}
      onAnimationComplete={() => document.body.style.overflow = 'auto'}
      className="fixed inset-0 bg-background flex items-center justify-center z-[9999] pointer-events-none"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Brush className="text-primary animate-pulse" size={40} />
        </div>
        <p className="mt-8 font-headline font-extrabold text-primary tracking-widest text-sm uppercase animate-pulse">Cinestroke</p>
      </div>
    </motion.div>
  );
};

export default Preloader;
