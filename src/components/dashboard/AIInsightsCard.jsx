import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiInsights } from '../../data/mockData';
import { MdAutoAwesome, MdLightbulbOutline, MdWarningAmber, MdCheckCircleOutline } from 'react-icons/md';

const AIInsightsCard = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % aiInsights.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeInsight = aiInsights[index];

  const getInsightIcon = (type) => {
    if (type === 'warning') return <MdWarningAmber className="text-warning text-lg flex-shrink-0" />;
    if (type === 'success') return <MdCheckCircleOutline className="text-success text-lg flex-shrink-0" />;
    return <MdLightbulbOutline className="text-primary-500 text-lg flex-shrink-0" />;
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[200px] overflow-hidden relative">
      <div className="flex items-center justify-between mb-4 border-b border-gray-50 dark:border-darkborder/50 pb-2">
        <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
          AI Energy Insights
        </h3>
        <MdAutoAwesome className="text-primary-500 animate-pulse" size={18} />
      </div>

      <div className="flex-1 flex items-center justify-center relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeInsight.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="flex items-start gap-3 w-full"
          >
            {getInsightIcon(activeInsight.type)}
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 leading-relaxed">
              {activeInsight.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Dots Indicator */}
      <div className="flex items-center justify-center gap-1.5 mt-2">
        {aiInsights.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === idx ? 'w-4 bg-primary-500' : 'w-1.5 bg-gray-200 dark:bg-darkborder'
            }`}
            aria-label={`Go to insight ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AIInsightsCard;
