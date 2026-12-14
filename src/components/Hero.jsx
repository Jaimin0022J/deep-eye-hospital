import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const HOSPITAL_PHOTOS = [
  '/gallery/a.jpg',
  '/gallery/b.jpg',
  '/gallery/c.jpg',
  '/gallery/d.jpg',
  '/gallery/e.jpg',
  '/gallery/f.jpg',
  '/gallery/g.jpg',
  '/gallery/h.jpg',
];

export default function Hero() {
  const { t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    HOSPITAL_PHOTOS.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % HOSPITAL_PHOTOS.length);
    }, 2500);
    return () => clearTimeout(timer);
  }, [slideIndex]);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="relative z-0 pt-24 pb-20 sm:pb-24 md:pt-32 md:pb-24 bg-gradient-to-br from-hospital-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden transition-colors duration-300">
      {/* Animated Decorative background shapes */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-96 h-96 bg-hospital-200/40 dark:bg-hospital-900/25 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-0 left-0 w-80 h-80 bg-brand-100/50 dark:bg-brand-900/20 rounded-full blur-3xl -z-10 -translate-x-1/4 translate-y-1/4 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-hospital-100/80 dark:bg-hospital-900/50 backdrop-blur-sm border border-hospital-200 dark:border-hospital-700/60 text-hospital-800 dark:text-hospital-300 px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{t.hero.ratingBadge}</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {t.hero.titleLine1} <br />
              <span className="inline-block py-1 bg-gradient-to-r from-hospital-600 via-teal-600 to-brand-600 dark:from-hospital-400 dark:via-teal-400 dark:to-brand-400 bg-clip-text text-transparent">
                {t.hero.titleLine2}
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.descriptionBeforeName}
              <span className="font-semibold text-slate-900 dark:text-white">{t.hero.hospitalName}</span>
              {t.hero.descriptionMiddle}
              <span className="font-semibold text-hospital-700 dark:text-hospital-400">{t.hero.surgeonHighlight}</span>
              {t.hero.descriptionAfter}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(13, 148, 136, 0.35)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('appointment')}
                className="w-full sm:w-auto justify-center bg-hospital-600 hover:bg-hospital-700 text-white font-bold px-6 sm:px-8 py-3.5 rounded-full shadow-lg shadow-hospital-600/30 transition-all duration-200 flex items-center gap-2"
              >
                {t.hero.bookAppointment}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('services')}
                className="w-full sm:w-auto bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-bold px-6 sm:px-8 py-3.5 rounded-full shadow-md transition-all duration-200"
              >
                {t.hero.exploreServices}
              </motion.button>
            </motion.div>

            {/* Quick Benefits */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 dark:border-slate-800 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-5 h-5 text-hospital-600 dark:text-hospital-400 flex-shrink-0" />
                <span>{t.hero.benefitClean}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Award className="w-5 h-5 text-hospital-600 dark:text-hospital-400 flex-shrink-0" />
                <span>{t.hero.benefitSurgeon}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 col-span-2 sm:col-span-1">
                <ShieldCheck className="w-5 h-5 text-hospital-600 dark:text-hospital-400 flex-shrink-0" />
                <span>{t.hero.benefitParking}</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
              className="relative w-full max-w-md lg:max-w-none"
            >
              {/* Image Frame border glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-hospital-500 to-brand-500 rounded-3xl blur opacity-30 animate-pulse"></div>
              
              {/* The main slideshow image */}
              <div className="relative bg-white dark:bg-slate-800 p-3 rounded-3xl shadow-2xl border border-transparent dark:border-slate-700 overflow-hidden aspect-[4/5] sm:aspect-[5/6] flex items-center justify-center">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.img
                      key={HOSPITAL_PHOTOS[slideIndex]}
                      src={HOSPITAL_PHOTOS[slideIndex]}
                      alt={(t.hero.galleryAlts && t.hero.galleryAlts[slideIndex]) || t.hero.imageAlt}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: 'easeInOut' }}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>

                  {/* Slide indicator dots */}
                  <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 bg-slate-900/55 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
                    {HOSPITAL_PHOTOS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Photo ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === slideIndex
                            ? 'w-5 bg-white'
                            : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating review card with infinite subtle levitation */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 left-2 sm:-left-6 md:-left-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 max-w-[230px] sm:max-w-[260px] z-10"
              >
                <div className="flex items-center gap-1.5 mb-1.5 text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  {t.hero.floatingReviewQuote}
                </p>
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100 mt-1.5 text-right">{t.hero.floatingReviewAuthor}</p>
              </motion.div>

              {/* Floating surgeons badge with breathing animation */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 right-2 sm:-top-6 sm:-right-4 lg:-right-6 bg-eyepurple-700 text-white py-2.5 px-4 sm:py-3 sm:px-5 rounded-2xl shadow-xl shadow-eyepurple-900/20 flex flex-col items-center justify-center font-bold border border-eyepurple-500/30 z-10"
              >
                <span className="text-lg sm:text-xl text-amber-300 font-extrabold">{t.hero.goldBadgeTop}</span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-purple-200 text-center font-semibold leading-snug">{t.hero.goldBadgeBottom}</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

