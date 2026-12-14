import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, MapPin, Accessibility } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Stats() {
  const { t } = useLanguage();

  const statStyles = [
    {
      icon: <Star className="w-8 h-8 text-amber-500 fill-amber-500" />,
      color: "from-amber-500/10 to-orange-500/10 dark:from-amber-500/15 dark:to-orange-500/10",
      border: "border-amber-100 dark:border-amber-500/20",
    },
    {
      icon: <Award className="w-8 h-8 text-hospital-600 dark:text-hospital-400" />,
      color: "from-hospital-500/10 to-teal-500/10 dark:from-hospital-500/15 dark:to-teal-500/10",
      border: "border-hospital-100 dark:border-hospital-500/20",
    },
    {
      icon: <MapPin className="w-8 h-8 text-brand-600 dark:text-brand-400" />,
      color: "from-brand-500/10 to-sky-500/10 dark:from-brand-500/15 dark:to-sky-500/10",
      border: "border-brand-100 dark:border-brand-500/20",
    },
    {
      icon: <Accessibility className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />,
      color: "from-emerald-500/10 to-green-500/10 dark:from-emerald-500/15 dark:to-green-500/10",
      border: "border-emerald-100 dark:border-emerald-500/20",
    },
  ];

  const statItems = t.stats.items.map((item, idx) => ({
    ...item,
    ...statStyles[idx],
  }));

  return (
    <section className="relative mt-2 lg:-mt-8 z-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl dark:shadow-slate-950/60 border border-slate-100 dark:border-slate-800 p-4 sm:p-6 lg:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 transition-colors duration-300"
        >
          {statItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`flex items-center gap-4 p-4 rounded-2xl border ${item.border} bg-gradient-to-br ${item.color} transition-shadow duration-300 hover:shadow-lg`}
            >
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex-shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white leading-tight">
                  {item.value}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

