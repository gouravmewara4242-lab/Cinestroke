import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AuthProvider } from './context/AuthContext';
import { supabase } from './lib/supabase';

// Critical above-fold — eager loaded
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';

// Below-fold — lazy loaded for faster LCP
const About        = lazy(() => import('./components/About'));
const Portfolio    = lazy(() => import('./components/Portfolio'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Services     = lazy(() => import('./components/Services'));
const Experience   = lazy(() => import('./components/Experience'));
const Contact      = lazy(() => import('./components/Contact'));
const Footer       = lazy(() => import('./components/Footer'));
const AdminPanel   = lazy(() => import('./components/AdminPanel'));
const Chatbot      = lazy(() => import('./components/Chatbot'));

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
      return () => { document.body.style.cursor = 'auto'; };
    }
  }, [isAdminMode]);

  useEffect(() => {
    const trackVisit = async () => {
      if (!isAdminMode && !sessionStorage.getItem('cinestroke_visited')) {
        sessionStorage.setItem('cinestroke_visited', 'true');
        try {
          const { error } = await supabase.from('site_visits').insert([{
            user_agent: navigator.userAgent,
            language: navigator.language,
          }]);
          if (error) {
            console.error('Supabase failed to track visit:', error.message);
            sessionStorage.removeItem('cinestroke_visited');
          }
        } catch (error) {
          console.error('Failed to track visit exception:', error);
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
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <AdminPanel />
          </Suspense>
        ) : (
          <>
            <Navbar />
            <Hero />
            <Suspense fallback={null}>
              <About />
              <Portfolio />
              <Testimonials />
              <Services />
              <Experience />
              <Contact />
              <Footer />
            </Suspense>
          </>
        )}
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      </div>
    </AuthProvider>
  );
}

