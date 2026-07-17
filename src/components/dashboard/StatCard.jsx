import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as MdIcons from 'react-icons/md';

const StatCard = ({ label, value, unit, icon: IconName, color, trend, trendUp, delay = 0 }) => {
  const [displayVal, setDisplayVal] = useState(0);

  // Determine if it is a number
  const isNumber = typeof value === 'number';

  // Count up animation
  useEffect(() => {
    if (!isNumber) return;
    let start = 0;
    const end = parseFloat(value);
    if (start === end) return;

    const duration = 1500;
    const range = end - start;
    let current = start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    
    // Fallback if stepTime is too small
    const steps = 60;
    const stepValue = range / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = start + stepValue * step;
      if (step >= steps) {
        setDisplayVal(end);
        clearInterval(timer);
      } else {
        setDisplayVal(Math.round(current * 100) / 100);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isNumber]);

  // Dynamically resolve Icon component if it is a string
  let ResolvedIcon = MdIcons.MdTrendingUp; // default fallback
  if (typeof IconName === 'string' && MdIcons[IconName]) {
    ResolvedIcon = MdIcons[IconName];
  } else if (typeof IconName === 'function') {
    ResolvedIcon = IconName;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.01, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)' }}
      className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 relative overflow-hidden group cursor-default"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            {label}
          </p>
          <div className="flex items-baseline gap-1 mt-2">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight tabular-nums">
              {isNumber ? displayVal : value}
            </h3>
            {unit && (
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
                {unit}
              </span>
            )}
          </div>
        </div>

        {/* Icon with gradient badge */}
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg text-white group-hover:scale-110 transition-transform duration-300`}>
          <ResolvedIcon size={20} />
        </div>
      </div>

      {/* Trend Row */}
      {trend && (
        <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold">
          {trendUp === true && (
            <span className="text-danger flex items-center">
              ▲ <span className="ml-0.5">{trend}</span>
            </span>
          )}
          {trendUp === false && (
            <span className="text-success flex items-center">
              ▼ <span className="ml-0.5">{trend}</span>
            </span>
          )}
          {trendUp === null && (
            <span className="text-primary-500 flex items-center">
              ● <span className="ml-0.5">{trend}</span>
            </span>
          )}
          <span className="text-gray-400 dark:text-gray-500 font-medium">vs last month</span>
        </div>
      )}
    </motion.div>
  );
};

export default StatCard;
