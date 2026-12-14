import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LanguageModal from './components/LanguageModal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import CharitableCare from './components/CharitableCare';
import SelfAssessment from './components/SelfAssessment';
import Reviews from './components/Reviews';
import About from './components/About';
import AppointmentForm from './components/AppointmentForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  const setThemeMode = (isDark) => setDarkMode(isDark);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans selection:bg-hospital-100 selection:text-hospital-900 dark:selection:bg-hospital-900 dark:selection:text-hospital-100 scroll-smooth relative overflow-x-hidden transition-colors duration-300">
      {/* Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-hospital-500 via-teal-500 to-brand-500 origin-left z-50 shadow-sm"
        style={{ scaleX }}
      />

      <LanguageModal darkMode={darkMode} />
      <Navbar darkMode={darkMode} onChangeTheme={setThemeMode} />
      <main>
        <Hero />
        <Stats />
        <Services />
        <CharitableCare />
        <About />
        <Reviews />
        <Contact />
        <AppointmentForm />
        <SelfAssessment />
      </main>
      <Footer />

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label={t.common.scrollToTop}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-hospital-600 hover:bg-hospital-700 text-white p-3 sm:p-3.5 rounded-full shadow-lg shadow-hospital-600/30 border border-white/20 transition-colors focus:outline-none"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;

