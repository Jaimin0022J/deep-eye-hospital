import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Phone, CheckCircle, Clock, User, Heart, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AppointmentForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: 'morning',
    service: 'general',
    notes: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert(t.appointment.validationAlert);
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: 'morning',
      service: 'general',
      notes: ''
    });
    setSubmitted(false);
  };

  return (
    <section id="appointment" className="py-20 bg-gradient-to-br from-hospital-50 to-brand-50 dark:from-slate-950 dark:to-slate-900 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-hospital-600 dark:text-hospital-400 mb-2">
            {t.appointment.kicker}
          </h2>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.appointment.heading}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
            {t.appointment.subheading}
          </p>
        </motion.div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200/60 dark:border-slate-800 p-5 sm:p-10 transition-all duration-300"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="appointment-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                      <User className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
                      {t.appointment.nameLabel} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.appointment.namePlaceholder}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
                      {t.appointment.phoneLabel} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={t.appointment.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                      {t.appointment.emailLabel}
                    </label>
                    <input
                      type="email"
                      placeholder={t.appointment.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                    />
                  </div>

                  {/* Appointment Date */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
                      {t.appointment.dateLabel} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                    />
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
                      {t.appointment.timeLabel}
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                    >
                      <option value="morning">{t.appointment.timeOptions.morning}</option>
                      <option value="afternoon">{t.appointment.timeOptions.afternoon}</option>
                      <option value="evening">{t.appointment.timeOptions.evening}</option>
                    </select>
                  </div>

                  {/* Type of Service */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-hospital-600 dark:text-hospital-400" />
                      {t.appointment.serviceLabel}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                    >
                      <option value="general">{t.appointment.serviceOptions.general}</option>
                      <option value="cataract">{t.appointment.serviceOptions.cataract}</option>
                      <option value="prescription">{t.appointment.serviceOptions.prescription}</option>
                    </select>
                  </div>

                </div>

                {/* Extra Notes */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                    {t.appointment.notesLabel}
                  </label>
                  <textarea
                    rows="3"
                    placeholder={t.appointment.notesPlaceholder}
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-hospital-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-hospital-600 hover:bg-hospital-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-hospital-600/25 transition-colors flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {t.appointment.submitButton}
                    </>
                  )}
                </motion.button>
              </motion.form>
            ) : (
              /* Success State */
              <motion.div
                key="success-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-8 space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-16 h-16 bg-hospital-50 dark:bg-hospital-900/50 rounded-full flex items-center justify-center text-hospital-600 dark:text-hospital-400 mx-auto border border-hospital-200 dark:border-hospital-800 shadow-inner"
                >
                  <CheckCircle className="w-8 h-8" />
                </motion.div>
                
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">{t.appointment.successTitle}</h4>
                  <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
                    {t.appointment.successBody1}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{formData.name}</span>
                    {t.appointment.successBody2}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{formData.phone}</span>
                    {t.appointment.successBody3}
                  </p>
                </div>

                {/* Receipt details */}
                <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 sm:p-6 max-w-md mx-auto border border-slate-100 dark:border-slate-700 text-left space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                    <span className="text-slate-400 font-medium">{t.appointment.receiptService}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100 sm:text-right">
                      {t.appointment.serviceOptions[formData.service] || t.appointment.serviceOptions.general}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                    <span className="text-slate-400 font-medium">{t.appointment.receiptDate}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">{formData.date}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                    <span className="text-slate-400 font-medium">{t.appointment.receiptSession}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {t.appointment.timeLabels[formData.time] || formData.time}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetForm}
                  className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 font-bold px-6 py-2.5 rounded-full text-sm transition-colors"
                >
                  {t.appointment.submitAnother}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

