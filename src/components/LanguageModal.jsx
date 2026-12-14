import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import Logo from './Logo';

export default function LanguageModal({ darkMode = false }) {
  const { language, t, showLanguagePrompt, selectLanguage } = useLanguage();

  useEffect(() => {
    if (!showLanguagePrompt) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showLanguagePrompt]);

  return (
    <AnimatePresence>
      {showLanguagePrompt && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="language-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/70 dark:bg-slate-950/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-8 text-center"
          >
            {/* Brand Logo */}
            <div className="flex justify-center mb-4 sm:mb-5">
              <Logo className="h-12 sm:h-14" darkMode={darkMode} showSubtitle={true} />
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-hospital-50 dark:bg-hospital-900/50 border border-hospital-100 dark:border-hospital-800 text-hospital-700 dark:text-hospital-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Languages className="w-3.5 h-3.5" />
              <span>{t.languageModal.badge}</span>
            </div>

            <h2
              id="language-modal-title"
              className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              {t.languageModal.title}
            </h2>

            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {t.languageModal.subtitle}
            </p>

            {/* Language Options */}
            <div className="mt-6 space-y-3 text-left">
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected = language === option.code;
                const scriptFontClass =
                  option.code === 'gu'
                    ? 'font-gujarati'
                    : option.code === 'hi'
                      ? 'font-hindi'
                      : '';
                return (
                  <motion.button
                    key={option.code}
                    type="button"
                    whileHover={{ scale: 1.015, x: 3 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => selectLanguage(option.code)}
                    className={`w-full flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border transition-all duration-200 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-hospital-500 ${scriptFontClass} ${
                      isSelected
                        ? 'bg-hospital-50/90 dark:bg-hospital-900/35 border-hospital-500 dark:border-hospital-500 shadow-md'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-hospital-400 dark:hover:border-hospital-500 hover:bg-white dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div
                        className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-extrabold text-sm sm:text-base flex-shrink-0 ${
                          isSelected
                            ? 'bg-hospital-600 text-white shadow-sm'
                            : 'bg-white dark:bg-slate-900 text-hospital-700 dark:text-hospital-400 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {option.shortLabel}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                          <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                            {option.nativeName}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            ({option.englishName})
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {option.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isSelected
                          ? 'bg-hospital-600 text-white'
                          : 'bg-slate-200/70 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                      }`}
                    >
                      {isSelected ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <p className="mt-5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {t.languageModal.continueHint}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
