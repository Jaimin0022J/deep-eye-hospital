import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, RefreshCw, ChevronRight, AlertCircle, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SelfAssessment() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions = t.quiz.questions;

  const handleSelectOption = (points) => {
    const nextAnswers = [...answers, points];
    setAnswers(nextAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setQuizFinished(false);
  };

  const getResult = () => {
    const totalScore = answers.reduce((sum, current) => sum + current, 0);

    if (totalScore <= 5) {
      return {
        ...t.quiz.results.healthy,
        color:
          'text-emerald-600 bg-emerald-50 border-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/60 dark:border-emerald-800/70',
      };
    } else if (totalScore <= 8) {
      return {
        ...t.quiz.results.mild,
        color:
          'text-amber-600 bg-amber-50 border-amber-100 dark:text-amber-300 dark:bg-amber-950/60 dark:border-amber-800/70',
      };
    } else {
      return {
        ...t.quiz.results.priority,
        color:
          'text-rose-600 bg-rose-50 border-rose-100 dark:text-rose-300 dark:bg-rose-950/60 dark:border-rose-800/70',
      };
    }
  };

  const result = quizFinished ? getResult() : null;
  const progressText = t.quiz.questionProgress
    .replace('{current}', String(currentStep + 1))
    .replace('{total}', String(questions.length));

  return (
    <section id="quiz" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-hospital-600 dark:text-hospital-300 bg-hospital-50 dark:bg-hospital-900/50 px-3 py-1 rounded-full border border-hospital-100 dark:border-hospital-800">
            {t.quiz.badge}
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
            {t.quiz.heading}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            {t.quiz.subheading}
          </p>
        </motion.div>

        {/* Quiz Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-lg relative overflow-hidden transition-colors duration-300"
        >
          {/* Progress bar */}
          {!quizFinished && (
            <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-200 dark:bg-slate-700">
              <motion.div 
                className="h-full bg-hospital-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          )}

          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Question step info */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-hospital-600 dark:text-hospital-400 uppercase tracking-wider">
                    {progressText}
                  </span>
                  <HelpCircle className="w-5 h-5 text-slate-400" />
                </div>

                {/* Question text */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-8 leading-snug">
                  {questions[currentStep].question}
                </h3>

                {/* Options list */}
                <div className="space-y-4">
                  {questions[currentStep].options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.015, x: 4 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => handleSelectOption(option.points)}
                      className="w-full text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-hospital-500 dark:hover:border-hospital-500 hover:bg-hospital-50/30 dark:hover:bg-slate-800 p-4 sm:p-5 rounded-2xl font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white shadow-sm transition-colors flex justify-between items-center group"
                    >
                      <span className="text-sm sm:text-base leading-relaxed">{option.text}</span>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-hospital-600 dark:group-hover:text-hospital-400 group-hover:translate-x-1 transition-all flex-shrink-0 ml-3" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-4 space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-16 h-16 bg-hospital-100 dark:bg-hospital-900/50 rounded-full flex items-center justify-center mx-auto text-hospital-600 dark:text-hospital-400 mb-2 shadow-inner"
                >
                  <AlertCircle className="w-8 h-8" />
                </motion.div>

                {/* Result header */}
                <div className="space-y-1">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${result.color}`}>
                    {result.status}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
                    {result.title}
                  </h3>
                </div>

                {/* Result explanation */}
                <div className="max-w-2xl mx-auto space-y-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                    {result.message}
                  </p>
                  <div className="h-px bg-slate-100 dark:bg-slate-800 w-full my-3"></div>
                  <p className="text-sm font-semibold text-hospital-700 dark:text-hospital-400">
                    {result.action}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      const el = document.getElementById('appointment');
                      if (el) {
                        const navOffset = 80;
                        const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
                        window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
                      }
                    }}
                    className="bg-hospital-600 hover:bg-hospital-700 text-white font-bold px-6 py-3 rounded-full shadow-md flex items-center justify-center gap-2 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    {t.quiz.bookExam}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetQuiz}
                    className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    {t.quiz.retakeQuiz}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

