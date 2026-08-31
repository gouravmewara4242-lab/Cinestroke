import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import AdminPanel from './components/AdminPanel';
import Chatbot from './components/Chatbot';
import { supabase } from './lib/supabase';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle admin mode on Cmd/Ctrl + Shift + A
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminMode(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isAdminMode) {
      document.body.style.cursor = 'none';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [isAdminMode]);

  useEffect(() => {
    const trackVisit = async () => {
      // Only track if not in admin mode, and haven't tracked this session yet
      if (!isAdminMode && !sessionStorage.getItem('cinestroke_visited')) {
        // Set immediately to prevent double-firing in React Strict Mode
        sessionStorage.setItem('cinestroke_visited', 'true');
        try {
          const { error } = await supabase.from('site_visits').insert([{
            user_agent: navigator.userAgent,
            language: navigator.language
          }]);

          if (error) {
            console.error("Supabase failed to track visit:", error.message);
            sessionStorage.removeItem('cinestroke_visited'); // Revert on failure
          }
        } catch (error) {
          console.error("Failed to track visit exception:", error);
          sessionStorage.removeItem('cinestroke_visited');
        }
      }
    };

    trackVisit();
  }, [isAdminMode]);

  return (
    <AuthProvider>
      <div className="grain-texture min-h-screen">
        {!isAdminMode && <Preloader />}
        {!isAdminMode && <CustomCursor />}

        {isAdminMode ? (
          <AdminPanel />
        ) : (
          <>
            <Navbar />
            <Hero />
            <About />
            <Portfolio />
            <Testimonials />
            <Services />
            <Experience />
            <Contact />
            <Footer />
          </>
        )}
        <Chatbot />
      </div>
    </AuthProvider>
  );
}
