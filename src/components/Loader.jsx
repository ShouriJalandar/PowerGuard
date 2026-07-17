import { motion } from 'framer-motion';
import { MdElectricBolt } from 'react-icons/md';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-darkbg flex flex-col items-center justify-center z-50">
      {/* Background subtle grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37,99,235,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative flex flex-col items-center gap-8">
        {/* Animated logo icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, type: 'spring', bounce: 0.4 }}
          className="relative"
        >
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="w-28 h-28 rounded-full border-4 border-transparent"
            style={{
              borderTopColor: '#2563eb',
              borderRightColor: '#3b82f6',
            }}
          />
          {/* Inner icon */}
          <div className="absolute inset-3 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
            <MdElectricBolt size={40} className="text-white drop-shadow-lg" />
          </div>
          {/* Orbiting dot */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
          >
            <div className="w-3 h-3 bg-primary-400 rounded-full shadow-lg shadow-primary-500/50 absolute -top-1 left-1/2 -translate-x-1/2" />
          </motion.div>
        </motion.div>

        {/* Brand text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-black text-white tracking-tight">
            Power<span className="text-primary-400">Guard</span>
          </h1>
          <p className="text-blue-300 text-sm font-medium mt-1 tracking-widest uppercase">
            Smart Electricity Monitoring
          </p>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="w-64 flex flex-col items-center gap-3"
        >
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.8, duration: 1.3, ease: 'easeInOut' }}
              className="h-full bg-gradient-primary rounded-full"
            />
          </div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-blue-300/70 text-xs font-medium tracking-wider"
          >
            Authenticating User...
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default Loader;
