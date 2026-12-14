import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, Sun, Moon, Globe, ChevronDown, Check } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

export default function Navbar({ darkMode = false, onChangeTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const langDropdownRef = useRef(null);

  const { language, t, selectLanguage } = useLanguage();
  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[2];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section for indicator
      const sections = ['home', 'services', 'about', 'reviews', 'contact', 'appointment', 'quiz'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: t.nav.services, id: 'services' },
    { name: t.nav.about, id: 'about' },
    { name: t.nav.reviews, id: 'reviews' },
    { name: t.nav.contact, id: 'contact' },
    { name: t.nav.quiz, id: 'quiz' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md dark:shadow-slate-950/50 dark:border-b dark:border-slate-800 py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-2 sm:gap-3">
          {/* Logo */}
          <motion.div
            className="cursor-pointer min-w-0 flex-shrink"
            onClick={() => scrollToSection('home')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Logo className="h-9 sm:h-11 lg:h-12" darkMode={darkMode} />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-2 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-hospital-600 dark:text-hospital-400'
                      : 'text-slate-600 dark:text-slate-300 hover:text-hospital-600 dark:hover:text-hospital-400'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-hospital-600 dark:bg-hospital-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Corner Controls: CTA, Language Switcher & Light/Dark Mode */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <div className="hidden lg:flex items-center space-x-3 mr-1">
              <a
                href="tel:09638612295"
                className="hidden xl:flex items-center text-slate-700 dark:text-slate-200 hover:text-hospital-600 dark:hover:text-hospital-400 font-semibold text-sm whitespace-nowrap transition-colors duration-200"
              >
                <Phone className="w-4 h-4 mr-1.5 text-hospital-600 dark:text-hospital-400 animate-pulse" />
                096386 12295
              </a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('appointment')}
                className="bg-hospital-600 hover:bg-hospital-700 text-white px-4 py-2 sm:py-2.5 rounded-full font-semibold shadow-lg shadow-hospital-600/20 text-xs xl:text-sm whitespace-nowrap transition-all duration-200"
              >
                {t.nav.bookAppointment}
              </motion.button>
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-label={t.nav.languageLabel}
                aria-expanded={langMenuOpen}
                title={t.nav.languageLabel}
                className="inline-flex items-center gap-1 sm:gap-1.5 h-8 sm:h-10 px-2 sm:px-3 rounded-full bg-slate-100/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-hospital-400 dark:hover:border-hospital-500 text-[11px] sm:text-xs font-bold shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hospital-500"
              >
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-hospital-600 dark:text-hospital-400" />
                <span>{currentLangOption.shortLabel}</span>
                <ChevronDown
                  className={`hidden sm:block w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl py-1.5 z-50"
                    role="menu"
                  >
                    {LANGUAGE_OPTIONS.map((option) => {
                      const isActive = language === option.code;
                      const scriptFontClass =
                        option.code === 'gu'
                          ? 'font-gujarati'
                          : option.code === 'hi'
                            ? 'font-hindi'
                            : '';
                      return (
                        <button
                          key={option.code}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            selectLanguage(option.code);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors ${scriptFontClass} ${
                            isActive
                              ? 'bg-hospital-50 dark:bg-hospital-900/40 text-hospital-700 dark:text-hospital-300 font-bold'
                              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium'
                          }`}
                        >
                          <span>
                            {option.nativeName}{' '}
                            <span className="text-xs text-slate-400 font-normal">
                              ({option.englishName})
                            </span>
                          </span>
                          {isActive && (
                            <Check className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Light & Dark Mode Switcher (Top-Right Corner) */}
            <div
              role="group"
              aria-label="Theme mode"
              className="inline-flex items-center p-0.5 sm:p-1 rounded-full bg-slate-100/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700 shadow-sm"
            >
              <button
                type="button"
                onClick={() => onChangeTheme && onChangeTheme(false)}
                aria-label={t.nav.lightMode}
                aria-pressed={!darkMode}
                title={t.nav.lightMode}
                className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hospital-500 ${
                  !darkMode
                    ? 'bg-white text-amber-500 shadow-sm scale-105'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme && onChangeTheme(true)}
                aria-label={t.nav.darkMode}
                aria-pressed={darkMode}
                title={t.nav.darkMode}
                className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hospital-500 ${
                  darkMode
                    ? 'bg-slate-900 text-amber-300 shadow-sm scale-105'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-700 dark:text-slate-200 hover:text-hospital-600 dark:hover:text-hospital-400 focus:outline-none p-1.5 sm:p-2 rounded-lg"
                aria-label={t.nav.toggleMenu}
              >
                {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-100 dark:border-slate-800 shadow-xl overflow-y-auto max-h-[calc(100vh-4.5rem)]"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-hospital-50 dark:hover:bg-slate-800 hover:text-hospital-600 dark:hover:text-hospital-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}

              {/* Language Picker inside mobile drawer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 px-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
                  {t.nav.languageLabel}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {LANGUAGE_OPTIONS.map((option) => {
                    const isActive = language === option.code;
                    const scriptFontClass =
                      option.code === 'gu'
                        ? 'font-gujarati'
                        : option.code === 'hi'
                          ? 'font-hindi'
                          : '';
                    return (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => {
                          selectLanguage(option.code);
                          setIsOpen(false);
                        }}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${scriptFontClass} ${
                          isActive
                            ? 'bg-hospital-600 border-hospital-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {option.nativeName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col space-y-3 px-1">
                <a
                  href="tel:09638612295"
                  className="flex items-center text-slate-700 dark:text-slate-200 font-semibold px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Phone className="w-4 h-4 mr-2 text-hospital-600 dark:text-hospital-400" />
                  096386 12295
                </a>
                <button
                  onClick={() => scrollToSection('appointment')}
                  className="w-full bg-hospital-600 hover:bg-hospital-700 text-white text-center py-3 rounded-full font-semibold shadow-md active:scale-95 transition-transform"
                >
                  {t.nav.bookAppointment}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

