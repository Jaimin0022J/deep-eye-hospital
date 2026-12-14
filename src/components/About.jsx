import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Accessibility,
  Users,
  UserCheck,
  Phone,
  ShieldCheck,
  HeartHandshake,
  Copy,
  Check,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CONTACT_PHOTOS = {
  '09898528899': {
    src: '/vm-patel.png',
    imgClass: 'object-cover object-top',
  },
  '09638612295': {
    src: '/ir-desai.jpg',
    imgClass: 'object-cover object-top',
  },
};

export default function About() {
  const { t } = useLanguage();
  const [copiedTel, setCopiedTel] = useState(null);

  const credentialIcons = [Award, Users, Accessibility];

  const credentials = t.about.credentials.map((cred, idx) => ({
    ...cred,
    Icon: credentialIcons[idx] || Award,
  }));

  const handleCopyPhone = (tel, phone) => {
    try {
      navigator.clipboard?.writeText(phone.replace(/\s+/g, ''));
      setCopiedTel(tel);
      setTimeout(() => setCopiedTel(null), 2000);
    } catch {}
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust & Hospital Leadership Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#021F91] via-[#062a9e] to-[#0a3c7d] dark:from-slate-800/90 dark:via-slate-900 dark:to-slate-900 text-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-blue-900/40 dark:border-slate-700/80 shadow-2xl"
        >
          {/* Ambient Decorative Glow */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-hospital-400/15 dark:bg-hospital-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-brand-400/15 dark:bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15 dark:border-slate-700/80">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 dark:bg-hospital-500/15 border border-white/20 dark:border-hospital-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-hospital-100 dark:text-hospital-300">
                <UserCheck className="w-3.5 h-3.5" />
                <span>{t.charitable.contactsTitle}</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white mt-2.5 leading-snug">
                {t.charitable.contactsSubtitle}
              </h4>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 dark:bg-slate-800/90 border border-white/15 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold text-blue-100 dark:text-slate-300 self-start sm:self-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4 text-hospital-300 dark:text-hospital-400" />
              <span>{t.contact.trustReg}</span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-6">
            {t.charitable.contacts.map((person, idx) => {
              const photo = CONTACT_PHOTOS[person.tel];
              const isCopied = copiedTel === person.tel;
              return (
                <div
                  key={idx}
                  className="bg-white/95 dark:bg-slate-800/90 backdrop-blur-sm text-slate-900 dark:text-white rounded-2xl p-5 sm:p-6 border border-white/50 dark:border-slate-700/90 hover:border-hospital-300 dark:hover:border-hospital-500/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-left">
                    {/* Framed Circular Studio Portrait */}
                    <div className="p-[3px] rounded-full bg-gradient-to-br from-hospital-400 via-brand-400 to-hospital-200 dark:from-hospital-400 dark:via-brand-500 dark:to-hospital-600 shadow-lg flex-shrink-0">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-200 ring-2 ring-white dark:ring-slate-900">
                        {photo ? (
                          <img
                            src={photo.src}
                            alt={person.name}
                            className={`w-full h-full ${photo.imgClass}`}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-hospital-50 text-hospital-700">
                            <UserCheck className="w-9 h-9" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h5 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug tracking-tight">
                        {person.name}
                      </h5>
                      <p className="text-xs sm:text-sm font-semibold text-hospital-700 dark:text-hospital-300 mt-1.5 leading-relaxed">
                        {person.role}
                      </p>
                    </div>
                  </div>

                  {/* Direct Contact Action Bar */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 flex flex-wrap items-center justify-center sm:justify-between gap-2.5">
                    <a
                      href={`tel:${person.tel}`}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#021F91] dark:bg-hospital-600 hover:bg-blue-800 dark:hover:bg-hospital-500 text-white font-extrabold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{person.phone}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyPhone(person.tel, person.phone)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 hover:bg-hospital-50 hover:text-hospital-700 dark:hover:bg-hospital-900/60 dark:hover:text-hospital-300 border border-slate-200/80 dark:border-slate-600/80 transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{t.charitable.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.charitable.copyLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Pioneering Vision Care & Credentials */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Description Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-hospital-700 dark:text-hospital-300 bg-hospital-50 dark:bg-hospital-900/50 px-3.5 py-1.5 rounded-full border border-hospital-200/80 dark:border-hospital-800">
                  {t.about.kicker}
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3.5 tracking-tight leading-tight">
                  {t.about.heading}
                </h3>
                <div className="w-16 h-1.5 bg-gradient-to-r from-hospital-500 to-brand-500 mt-4 rounded-full"></div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-[17px] leading-relaxed">
                {t.about.para1Before}
                <span className="font-bold text-slate-900 dark:text-white">{t.about.hospitalName}</span>
                {t.about.para1After}
              </p>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-[17px] leading-relaxed">
                {t.about.para2}
              </p>
            </div>

            {/* Trust Credentials Highlight Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 bg-hospital-50 dark:bg-hospital-900/50 border border-hospital-200/80 dark:border-hospital-800 text-hospital-800 dark:text-hospital-300 px-3.5 py-2 rounded-xl text-xs font-bold">
                <ShieldCheck className="w-4 h-4 flex-shrink-0 text-hospital-600 dark:text-hospital-400" />
                <span>{t.contact.trustReg}</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300 px-3.5 py-2 rounded-xl text-xs font-bold">
                <HeartHandshake className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{t.charitable.taxBenefitBadge}</span>
              </div>
            </div>
          </motion.div>

          {/* Credentials Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {credentials.map((cred, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex-1 flex gap-4 items-center p-4 sm:p-5 bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-hospital-400 dark:hover:border-hospital-500/60 hover:bg-white dark:hover:bg-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="p-3 bg-gradient-to-br from-hospital-100 to-hospital-50 dark:from-hospital-900/70 dark:to-hospital-950/60 border border-hospital-200/70 dark:border-hospital-700/60 rounded-xl flex-shrink-0 text-hospital-700 dark:text-hospital-300 shadow-sm">
                  <cred.Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h5 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug">
                    {cred.title}
                  </h5>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
