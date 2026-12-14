import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Reviews() {
  const { t } = useLanguage();
  const reviewsData = t.reviews.items;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Auto slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section id="reviews" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      {/* Decorative floating ambient orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-0 w-80 h-80 bg-hospital-200/40 dark:bg-hospital-900/25 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-brand-100/40 dark:bg-brand-900/20 rounded-full blur-3xl translate-y-1/3 translate-x-1/3 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-hospital-600 dark:text-hospital-300 bg-hospital-50 dark:bg-hospital-900/50 px-3 py-1 rounded-full border border-hospital-100 dark:border-hospital-800">
            {t.reviews.badge}
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            {t.reviews.heading}
          </h3>
          <div className="w-16 h-1 bg-hospital-600 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Rating Summary Card (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-lg flex flex-col justify-between transition-colors duration-300"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-hospital-50 dark:bg-hospital-900/50 text-hospital-700 dark:text-hospital-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {t.reviews.verifiedRating}
                </span>
              </div>
              
              <h4 className="text-slate-800 dark:text-slate-100 font-bold text-lg mb-2">{t.reviews.satisfactionHeading}</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-black text-slate-950 dark:text-white">4.6</span>
                <span className="text-slate-400 font-medium text-lg">/ 5</span>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-2 text-amber-500">
                <Star className="w-5 h-5 fill-amber-500" />
                <Star className="w-5 h-5 fill-amber-500" />
                <Star className="w-5 h-5 fill-amber-500" />
                <Star className="w-5 h-5 fill-amber-500" />
                <Star className="w-5 h-5 text-amber-500 fill-amber-200" />
              </div>

              <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold mb-6">
                {t.reviews.basedOn}
              </p>

              {/* Animated Rating Bars */}
              <div className="space-y-2 mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 w-3">5</span>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '80%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-amber-500 rounded-full"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 w-3">4</span>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '10%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                      className="h-full bg-slate-300 dark:bg-slate-600 rounded-full"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 w-3">3</span>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-200 dark:bg-slate-700 w-[0%] rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 w-3">2</span>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-200 dark:bg-slate-700 w-[0%] rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 w-3">1</span>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '10%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                      className="h-full bg-amber-500 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://maps.google.com/?cid=12295" 
              target="_blank" 
              rel="noreferrer"
              className="w-full text-center bg-hospital-600 hover:bg-hospital-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              {t.reviews.writeReview}
            </motion.a>
          </motion.div>

          {/* Interactive Testimonials Carousel (Right) */}
          <div className="lg:col-span-8 relative">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-8 lg:p-12 border border-slate-200/80 dark:border-slate-800 shadow-xl relative min-h-[280px] sm:min-h-[320px] flex flex-col justify-between overflow-hidden transition-colors duration-300">
              <Quote className="absolute top-6 right-6 w-16 h-16 sm:w-20 sm:h-20 text-hospital-50/80 dark:text-slate-800/80 pointer-events-none" />

              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* User info */}
                    <div className="flex items-center gap-4">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-12 h-12 flex-shrink-0 ${reviewsData[currentIndex].bgColor} text-white rounded-full flex items-center justify-center font-bold text-lg shadow-md`}
                      >
                        {reviewsData[currentIndex].initial}
                      </motion.div>
                      <div>
                        <h5 className="font-extrabold text-slate-900 dark:text-white text-lg leading-tight">
                          {reviewsData[currentIndex].author}
                        </h5>
                        <span className="text-xs font-semibold text-slate-400">
                          {reviewsData[currentIndex].role}
                        </span>
                      </div>
                    </div>

                    {/* Rating stars & date */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-amber-500">
                        {[...Array(reviewsData[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-amber-500" />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-slate-400">
                        {reviewsData[currentIndex].time}
                      </span>
                    </div>
                  </div>

                  {/* Review Quote Text */}
                  <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed italic relative z-10 font-medium">
                    "{reviewsData[currentIndex].text}"
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-8 border-t border-slate-100 dark:border-slate-800 mt-6">
                {/* Dot Pagination */}
                <div className="flex items-center gap-2">
                  {reviewsData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                      }}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx === currentIndex ? 'w-8 bg-hospital-600' : 'w-2.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
                      }`}
                      aria-label={`${t.reviews.slideAriaPrefix} ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Arrow Controls */}
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handlePrev}
                    className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-hospital-50 dark:hover:bg-hospital-900/50 hover:text-hospital-600 dark:hover:text-hospital-400 text-slate-700 dark:text-slate-200 rounded-full transition-colors border border-slate-200/60 dark:border-slate-700"
                    aria-label={t.reviews.prevAria}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleNext}
                    className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-hospital-50 dark:hover:bg-hospital-900/50 hover:text-hospital-600 dark:hover:text-hospital-400 text-slate-700 dark:text-slate-200 rounded-full transition-colors border border-slate-200/60 dark:border-slate-700"
                    aria-label={t.reviews.nextAria}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


