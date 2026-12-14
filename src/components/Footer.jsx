import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const handleScroll = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-8 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
        >
          
          {/* Logo & Info */}
          <div className="space-y-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="cursor-pointer inline-block"
              onClick={() => handleScroll('home')}
            >
              <Logo className="h-12" darkMode={true} />
            </motion.div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t.footer.quickLinksTitle}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => handleScroll('services')} className="hover:text-hospital-400 transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {t.footer.links.services}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('charitable-care')} className="hover:text-hospital-400 transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {t.footer.links.charitable}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('about')} className="hover:text-hospital-400 transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {t.footer.links.about}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('reviews')} className="hover:text-hospital-400 transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {t.footer.links.reviews}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('contact')} className="hover:text-hospital-400 transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {t.footer.links.contact}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('quiz')} className="hover:text-hospital-400 transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {t.footer.links.quiz}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t.footer.contactInfoTitle}</h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li>
                <span className="font-bold text-slate-200 block">{t.footer.phoneConsultation}</span>
                <a href="tel:09638612295" className="hover:text-hospital-400 font-semibold text-hospital-400 text-base mt-0.5 block transition-colors">
                  096386 12295
                </a>
              </li>
              <li>
                <span className="font-bold text-slate-200 block">{t.footer.clinicAddress}</span>
                <span className="leading-relaxed mt-0.5 block">
                  {t.footer.fullAddress}
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t.footer.newsletterTitle}</h4>
            <p className="text-slate-400 text-xs sm:text-sm mb-4 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert(t.footer.newsletterSuccess); }} className="flex gap-2">
              <input
                type="email"
                required
                placeholder={t.footer.newsletterPlaceholder}
                className="min-w-0 w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-hospital-500 text-xs sm:text-sm flex-1"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="flex-shrink-0 bg-hospital-600 hover:bg-hospital-700 text-white p-2.5 rounded-xl transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          </div>

        </motion.div>

        {/* Disclaimer Line */}
        <div className="border-t border-slate-800/80 pt-6 mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-slate-500 max-w-xl text-center md:text-left leading-relaxed">
            {t.footer.disclaimer}
          </p>
          <div className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
            {t.footer.madeFor} <span className="text-slate-300">{t.footer.hospitalName}</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-slate-600">
          &copy; {currentYear} {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}

