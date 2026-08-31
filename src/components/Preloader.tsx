import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brush } from 'lucide-react';

const Preloader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = 'auto';
    }, 2800); // 2s delay + 0.8s transition
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="fixed inset-0 bg-background flex items-center justify-center z-[9999]"
        >
          <div className="flex flex-col items-center">
            <div className="relative w-24 h-24">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full"
              />
              <Brush 
                className="text-primary animate-pulse" 
                size={36} 
                style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '50%', 
                  transform: 'translate(-50%, -50%)',
                  margin: 0,
                  padding: 0
                }}
              />
            </div>
            <p className="mt-8 font-headline font-extrabold text-primary tracking-widest text-sm uppercase animate-pulse">Cinestroke</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
