import React from 'react';
import { ChevronUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background py-20 px-8 border-t border-primary/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div>
          <div className="text-3xl font-black tracking-tighter mb-4">Gourav Mewara</div>
          <p className="text-on-surface-variant font-medium">© {new Date().getFullYear()}. Hand-crafted with motion & love.</p>
        </div>
        <div className="flex gap-10 items-center">
          <a className="font-bold hover:text-primary transition-colors" href="#">Privacy</a>
          <a className="font-bold hover:text-primary transition-colors" href="#">Terms</a>
          <a className="font-bold hover:text-primary transition-colors" href="#">Careers</a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 rounded-full border-2 border-primary/20 flex items-center justify-center hover:bg-primary/10 transition-all"
          >
            <ChevronUp size={24} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
