import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Glasses, HeartPulse, X, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SERVICE_ICONS = {
  cataract: Eye,
  exams: Glasses,
  optical: HeartPulse,
};

export default function Services() {
  const { t } = useLanguage();
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const servicesList = t.services.items.map((item) => ({
    ...item,
    Icon: SERVICE_ICONS[item.id] || Eye,
  }));

  const selectedService =
    servicesList.find((service) => service.id === selectedServiceId) || null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-hospital-600 dark:text-hospital-300 bg-hospital-50 dark:bg-hospital-900/50 px-3 py-1 rounded-full border border-hospital-100 dark:border-hospital-800">
            {t.services.badge}
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            {t.services.heading}
          </h3>
          <div className="w-16 h-1 bg-hospital-600 mx-auto mt-4 rounded-full"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-4 text-base sm:text-lg">
            {t.services.subheading}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {servicesList.map((service) => (
            <motion.div 
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedServiceId(service.id)}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 lg:p-8 border border-slate-100 dark:border-slate-800 hover:border-hospital-300 dark:hover:border-hospital-500/60 shadow-sm hover:shadow-xl dark:hover:shadow-slate-950/60 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="bg-hospital-50 dark:bg-hospital-900/50 group-hover:bg-hospital-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 shadow-inner"
                >
                  <service.Icon className="w-6 h-6 text-hospital-600 dark:text-hospital-400 group-hover:text-white transition-colors duration-300" />
                </motion.div>
                <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-hospital-700 dark:group-hover:text-hospital-400 transition-colors duration-200">
                  {service.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center text-xs font-bold text-hospital-600 dark:text-hospital-400 group-hover:text-hospital-700 dark:group-hover:text-hospital-300 gap-1 mt-2">
                <span>{t.services.viewDetails}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Interactive Detail Modal with AnimatePresence */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedServiceId(null)}
              className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/75 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <button
                onClick={() => setSelectedServiceId(null)}
                aria-label={t.services.modalClose}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-hospital-100 dark:bg-hospital-900/50 text-hospital-700 dark:text-hospital-400 rounded-2xl">
                  <selectedService.Icon className="w-6 h-6 text-hospital-700 dark:text-hospital-400" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {selectedService.title}
                  </h4>
                  <span className="text-xs font-semibold text-hospital-600 dark:text-hospital-400 uppercase tracking-wider">
                    {t.services.modalTag}
                  </span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                {selectedService.description}
              </p>

              <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-3">{t.services.modalHighlightsTitle}</h5>
              <ul className="space-y-2.5 mb-8">
                {selectedService.details.map((item, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium"
                  >
                    <div className="p-1 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 rounded-full mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setSelectedServiceId(null);
                    const el = document.getElementById('appointment');
                    if (el) {
                      const navOffset = 80;
                      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
                      window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
                    }
                  }}
                  className="flex-1 bg-hospital-600 hover:bg-hospital-700 text-white font-bold py-3 px-5 rounded-xl shadow-md transition-colors text-center text-sm"
                >
                  {selectedService.ctaLabel}
                </motion.button>
                <button
                  onClick={() => setSelectedServiceId(null)}
                  className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-3 px-5 rounded-xl transition-colors text-sm"
                >
                  {t.services.modalClose}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}


