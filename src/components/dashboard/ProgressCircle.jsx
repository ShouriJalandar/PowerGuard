import { motion } from 'framer-motion';

const ProgressCircle = ({ value = 186, max = 250, label = 'Monthly Limit', unit = 'kWh' }) => {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  // SVG parameters
  const radius = 50;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine progress color
  const getProgressColor = () => {
    if (percentage < 60) return 'text-success stroke-success';
    if (percentage < 85) return 'text-warning stroke-warning';
    return 'text-danger stroke-danger';
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col items-center justify-between h-[200px]">
      <div className="w-full flex items-center justify-between border-b border-gray-50 dark:border-darkborder/50 pb-2">
        <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
          {label}
        </h3>
        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold">Target: {max} {unit}</span>
      </div>

      <div className="flex-1 flex items-center justify-center gap-6 w-full">
        {/* SVG Circle */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            {/* Background ring */}
            <circle
              cx="48"
              cy="48"
              r={radius}
              strokeWidth={strokeWidth}
              className="stroke-gray-100 dark:stroke-darkborder fill-transparent"
            />
            {/* Animated progress ring */}
            <motion.circle
              cx="48"
              cy="48"
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className={`fill-transparent ${getProgressColor()}`}
              strokeLinecap="round"
            />
          </svg>

          {/* Inner Percentage */}
          <div className="absolute text-center">
            <span className="text-xl font-black text-gray-800 dark:text-white block leading-none">
              {percentage}%
            </span>
          </div>
        </div>

        {/* Text Stats */}
        <div className="flex flex-col justify-center">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
            Consumed
          </span>
          <span className="text-lg font-black text-gray-800 dark:text-white mt-1 block">
            {value} <span className="text-xs font-bold text-gray-400">{unit}</span>
          </span>
          <span className="text-[9px] text-gray-400 dark:text-gray-600 font-semibold mt-1 block">
            {max - value} {unit} remaining
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressCircle;
