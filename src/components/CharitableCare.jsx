import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  HeartHandshake,
  CalendarCheck,
  Sparkles,
  IndianRupee,
  Clock,
  Landmark,
  ShieldCheck,
  Copy,
  Check,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function AnimatedCounter({ value, duration = 1800, active = true, triggerKey = '' }) {
  const match = String(value).match(/^([^\d]*)([\d,]+)(.*)$/);
  const prefix = match ? match[1] : '';
  const rawDigits = match ? match[2] : '';
  const suffix = match ? match[3] : '';
  const hasComma = rawDigits.includes(',');
  const target = rawDigits ? parseInt(rawDigits.replace(/,/g, ''), 10) : NaN;

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (Number.isNaN(target) || !active) {
      setCount(0);
      return undefined;
    }

    let rafId = null;
    let startTime = null;
    const easeOutQuart = (progress) => 1 - Math.pow(1 - progress, 4);

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.round(easeOutQuart(progress) * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    setCount(0);
    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [active, target, duration, triggerKey]);

  if (Number.isNaN(target)) {
    return (
      <div className="text-3xl sm:text-4xl font-black text-[#021F91] dark:text-hospital-400 tabular-nums">
        {value}
      </div>
    );
  }

  const shownValue = active ? count : 0;
  const formattedValue = hasComma ? shownValue.toLocaleString('en-US') : String(shownValue);

  return (
    <div className="text-3xl sm:text-4xl font-black text-[#021F91] dark:text-hospital-400 tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {prefix}
        {formattedValue}
        {suffix}
      </span>
    </div>
  );
}

export default function CharitableCare() {
  const { t, language, showLanguagePrompt } = useLanguage();
  const [copiedKey, setCopiedKey] = useState(null);
  const statsContainerRef = useRef(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const el = statsContainerRef.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setStatsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStatsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopy = (key, value) => {
    try {
      navigator.clipboard?.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {}
  };

  const programStyles = [
    {
      Icon: CalendarCheck,
      badgeClass:
        'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
      iconWrapClass:
        'bg-emerald-100/80 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
    },
    {
      Icon: Sparkles,
      badgeClass:
        'bg-hospital-50 text-hospital-700 border-hospital-200/70 dark:bg-hospital-900/50 dark:text-hospital-300 dark:border-hospital-800/70',
      iconWrapClass:
        'bg-hospital-100/80 text-hospital-700 dark:bg-hospital-900/50 dark:text-hospital-300',
    },
    {
      Icon: IndianRupee,
      badgeClass:
        'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
      iconWrapClass:
        'bg-amber-100/80 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
    },
    {
      Icon: Clock,
      badgeClass:
        'bg-brand-50 text-brand-700 border-brand-200/70 dark:bg-brand-900/40 dark:text-brand-400 dark:border-brand-700/60',
      iconWrapClass:
        'bg-brand-100/80 text-brand-700 dark:bg-brand-900/40 dark:text-brand-400',
    },
  ];

  const { bankFields } = t.charitable;

  return (
    <section
      id="charitable-care"
      className="py-20 bg-gradient-to-b from-white via-hospital-50/40 to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-hospital-700 dark:text-hospital-300 bg-hospital-50 dark:bg-hospital-900/50 px-3.5 py-1.5 rounded-full border border-hospital-200/80 dark:border-hospital-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.charitable.badge}
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            {t.charitable.heading}
          </h3>
          <div className="w-16 h-1 bg-hospital-600 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 dark:text-slate-400 mt-4 text-sm sm:text-base lg:text-lg leading-relaxed">
            {t.charitable.subheading}
          </p>
        </motion.div>

        {/* Impact Counters (2,000 / 350 / 275) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg p-5 sm:p-8 mb-10"
        >
          <p className="text-center text-xs font-bold uppercase tracking-wider text-hospital-600 dark:text-hospital-400 mb-5">
            {t.charitable.statsPeriod}
          </p>
          <div
            ref={statsContainerRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
          >
            {t.charitable.stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/70"
              >
                <AnimatedCounter
                  value={stat.value}
                  duration={idx === 0 ? 2000 : idx === 1 ? 1700 : 1550}
                  active={statsInView && !showLanguagePrompt}
                  triggerKey={language}
                />
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 4 Key Charitable Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-10">
          {t.charitable.programs.map((program, idx) => {
            const style = programStyles[idx % programStyles.length];
            const Icon = style.Icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-7 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300 flex gap-4 items-start"
              >
                <div
                  className={`p-3 rounded-xl flex-shrink-0 ${style.iconWrapClass}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border mb-2 ${style.badgeClass}`}
                  >
                    {program.tag}
                  </span>
                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {program.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {program.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Netramani Donation & Bank Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="p-3 bg-hospital-50 dark:bg-hospital-900/50 text-hospital-600 dark:text-hospital-400 rounded-2xl flex-shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  {t.charitable.donationTitle}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {t.charitable.donationDesc}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>{t.charitable.taxBenefitBadge}</span>
            </div>
          </div>

          {/* Bank Details Box */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-200/70 dark:border-slate-700">
              <Landmark className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
              <span>{t.charitable.bankTitle}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-slate-500 dark:text-slate-400 block">
                  {bankFields.bankNameLabel}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {bankFields.bankNameValue}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block">
                  {bankFields.branchLabel}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {bankFields.branchValue}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500 dark:text-slate-400 block">
                  {bankFields.holderLabel}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {bankFields.holderValue}
                </span>
              </div>

              {/* Copyable Account Number */}
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                    {bankFields.accountLabel}
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white tracking-wide break-all">
                    {bankFields.accountValue}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('acc', bankFields.accountValue)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-hospital-50 dark:bg-hospital-900/50 text-hospital-700 dark:text-hospital-300 hover:bg-hospital-100 dark:hover:bg-hospital-900 text-xs font-bold flex-shrink-0 transition-colors"
                >
                  {copiedKey === 'acc' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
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

              {/* Copyable IFSC */}
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                    {bankFields.ifscLabel}
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white tracking-wider">
                    {bankFields.ifscValue}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('ifsc', bankFields.ifscValue)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-hospital-50 dark:bg-hospital-900/50 text-hospital-700 dark:text-hospital-300 hover:bg-hospital-100 dark:hover:bg-hospital-900 text-xs font-bold flex-shrink-0 transition-colors"
                >
                  {copiedKey === 'ifsc' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
