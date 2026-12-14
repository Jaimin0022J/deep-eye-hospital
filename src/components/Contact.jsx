import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Accessibility, Car } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  const schedule = [
    { day: "Monday", hours: t.contact.openHours, status: "open", openMinutes: 9 * 60, closeMinutes: 17 * 60 },
    { day: "Tuesday", hours: t.contact.openHours, status: "open", openMinutes: 9 * 60, closeMinutes: 17 * 60 },
    { day: "Wednesday", hours: t.contact.openHours, status: "open", openMinutes: 9 * 60, closeMinutes: 17 * 60 },
    { day: "Thursday", hours: t.contact.openHours, status: "open", openMinutes: 9 * 60, closeMinutes: 17 * 60 },
    { day: "Friday", hours: t.contact.openHours, status: "open", tag: t.contact.fridayTag, openMinutes: 9 * 60, closeMinutes: 17 * 60 },
    { day: "Saturday", hours: t.contact.openHours, status: "open", openMinutes: 9 * 60, closeMinutes: 17 * 60 },
    { day: "Sunday", hours: t.contact.openHours, status: "open", tag: t.contact.sundayTag, openMinutes: 9 * 60, closeMinutes: 17 * 60 },
  ];

  const now = new Date();
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const currentDayName = daysOfWeek[now.getDay()];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todaySchedule = schedule.find((item) => item.day === currentDayName);

  const isClosedToday = !todaySchedule || todaySchedule.status === 'closed';
  const isOpenNow =
    !isClosedToday &&
    currentMinutes >= todaySchedule.openMinutes &&
    currentMinutes < todaySchedule.closeMinutes;
  const opensLaterToday = !isClosedToday && currentMinutes < todaySchedule.openMinutes;

  const statusBadge = isOpenNow
    ? {
        label: t.contact.statusOpenNow,
        pulse: true,
        wrapperClass: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/60 dark:border-emerald-800/60',
        dotClass: 'bg-emerald-500',
        pingClass: 'bg-emerald-400',
        textClass: 'text-emerald-700 dark:text-emerald-300',
      }
    : isClosedToday
      ? {
          label: t.contact.statusClosedToday,
          pulse: false,
          wrapperClass: 'bg-rose-50 dark:bg-rose-950/60 border-rose-200/60 dark:border-rose-800/60',
          dotClass: 'bg-rose-500',
          pingClass: '',
          textClass: 'text-rose-700 dark:text-rose-300',
        }
      : {
          label: opensLaterToday ? t.contact.statusOpensAt : t.contact.statusClosedNow,
          pulse: false,
          wrapperClass: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200/60 dark:border-amber-800/60',
          dotClass: 'bg-amber-500',
          pingClass: '',
          textClass: 'text-amber-700 dark:text-amber-300',
        };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-hospital-600 dark:text-hospital-400 mb-2">
            {t.contact.kicker}
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.contact.heading}
          </h3>
          <div className="w-16 h-1 bg-hospital-600 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Clinic Information (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 flex flex-col"
          >
            <div className="space-y-6">
              <div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white">{t.contact.clinicName}</h4>
                <span className="inline-block mt-1.5 text-xs font-bold text-hospital-700 dark:text-hospital-300 bg-hospital-50 dark:bg-hospital-900/40 px-3 py-1 rounded-full border border-hospital-200/70 dark:border-hospital-800">
                  {t.contact.trustReg}
                </span>
              </div>
              
              {/* Address Card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-hospital-50 dark:bg-hospital-900/40 text-hospital-600 dark:text-hospital-400 rounded-xl flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm uppercase tracking-wider">{t.contact.addressLabel}</h5>
                  <p className="text-slate-600 dark:text-slate-300 mt-1 text-base leading-relaxed">
                    {t.contact.addressLine1}<br />
                    {t.contact.addressLine2}
                  </p>
                  <p className="text-slate-400 text-xs font-semibold mt-1">
                    {t.contact.plusCode}
                  </p>
                </div>
              </div>

              {/* Call Card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-hospital-50 dark:bg-hospital-900/40 text-hospital-600 dark:text-hospital-400 rounded-xl flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm uppercase tracking-wider">{t.contact.phoneLabel}</h5>
                  <a href="tel:09638612295" className="text-hospital-600 dark:text-hospital-400 hover:text-hospital-700 dark:hover:text-hospital-300 font-extrabold text-lg mt-1 block transition-colors">
                    096386 12295
                  </a>
                  <span className="text-slate-400 text-xs font-semibold">
                    {t.contact.phoneSubtext}
                  </span>
                </div>
              </div>
            </div>

            {/* Accessibility & Amenities Card */}
            <div className="bg-slate-50 dark:bg-slate-800/70 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-slate-900 rounded-lg text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-100 dark:border-slate-700 flex-shrink-0">
                  <Accessibility className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block">{t.contact.wheelchairTitle}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{t.contact.wheelchairSubtitle}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-slate-900 rounded-lg text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-100 dark:border-slate-700 flex-shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block">{t.contact.parkingTitle}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{t.contact.parkingSubtitle}</span>
                </div>
              </div>
            </div>

            {/* Directions Link */}
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://www.google.com/maps/dir/?api=1&destination=Deep+Eye+Hospital+Becharaji"
              target="_blank"
              rel="noreferrer"
              className="w-full text-center bg-hospital-600 hover:bg-hospital-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-hospital-600/20 transition-colors flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5 fill-white" />
              {t.contact.directionsButton}
            </motion.a>

          </motion.div>

          {/* Opening Hours Schedule (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="bg-slate-50 dark:bg-slate-800/70 rounded-3xl p-5 sm:p-8 border border-slate-200/80 dark:border-slate-700 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 bg-hospital-50 dark:bg-hospital-900/50 text-hospital-600 dark:text-hospital-400 rounded-xl flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 dark:text-white text-lg leading-tight">{t.contact.timingsTitle}</h4>
                    <span className="text-xs text-slate-400 font-semibold">{t.contact.timingsSubtitle}</span>
                  </div>
                </div>

                {/* Live Open/Closed Pulse Badge */}
                <div className={`flex items-center gap-2 border px-3 py-1.5 rounded-full shadow-sm whitespace-nowrap flex-shrink-0 ${statusBadge.wrapperClass}`}>
                  <span className="relative flex h-2.5 w-2.5">
                    {statusBadge.pulse && (
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusBadge.pingClass}`}></span>
                    )}
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${statusBadge.dotClass}`}></span>
                  </span>
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${statusBadge.textClass}`}>
                    {statusBadge.label}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {schedule.map((item, idx) => {
                  const isToday = item.day === currentDayName;
                  const isClosedRow = item.status === 'closed';
                  return (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      whileHover={{ scale: isToday ? 1.02 : 1.01 }}
                      className={`flex justify-between items-center gap-3 p-3 sm:p-3.5 rounded-xl border transition-all ${
                        isToday 
                          ? isClosedRow
                            ? 'bg-rose-600 border-rose-600 text-white shadow-md'
                            : 'bg-hospital-600 border-hospital-600 text-white shadow-md'
                          : 'bg-white dark:bg-slate-900 border-slate-200/60 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-hospital-300 dark:hover:border-hospital-500'
                      }`}
                    >
                      <span className="font-bold text-sm sm:text-base flex items-center gap-2 flex-wrap">
                        {t.contact.days[item.day] || item.day}
                        {item.tag && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isToday
                              ? 'bg-white/20 text-white'
                              : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/70'
                          }`}>
                            {item.tag}
                          </span>
                        )}
                        {isToday && (
                          <span className={`bg-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm ${
                            isClosedRow ? 'text-rose-700' : 'text-hospital-700'
                          }`}>
                            {t.contact.todayBadge}
                          </span>
                        )}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold whitespace-nowrap ${
                        isToday 
                          ? 'text-white' 
                          : isClosedRow 
                            ? 'text-rose-500 dark:text-rose-400' 
                            : 'text-slate-500 dark:text-slate-400'
                      }`}>
                        {item.hours}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <p className="text-[11px] text-slate-400 mt-4 text-center leading-relaxed">
                {t.contact.holidayNote}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

