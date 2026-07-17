import { motion } from 'framer-motion';
import { MdElectricBolt } from 'react-icons/md';

const Logo = ({ size = 'md', showText = true, light = false }) => {
  const sizes = {
    sm: { icon: 28, title: 'text-lg', sub: 'text-xs' },
    md: { icon: 36, title: 'text-2xl', sub: 'text-xs' },
    lg: { icon: 48, title: 'text-3xl', sub: 'text-sm' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3"
    >
      {/* Icon badge with premium glow */}
      <div className="relative">
        <div className="absolute -inset-1 rounded-2xl bg-primary-400 opacity-20 blur-md animate-pulse-ring" />
        <div
          className="relative flex items-center justify-center rounded-2xl bg-gradient-primary shadow-glow"
          style={{ width: s.icon + 12, height: s.icon + 12 }}
        >
          {/* Glow ring */}
          <div
            className="absolute inset-0 rounded-2xl animate-pulse-glow opacity-60"
            style={{ background: 'rgba(37,99,235,0.3)' }}
          />
          <MdElectricBolt
            size={s.icon}
            className="text-white relative z-10 drop-shadow-lg"
          />
        </div>
      </div>

      {showText && (
        <div>
          <h1
            className={`font-black tracking-tight leading-none ${s.title} ${
              light ? 'text-white' : 'text-gray-900 dark:text-white'
            }`}
          >
            Power<span className="text-primary-400">Guard</span>
          </h1>
          <p
            className={`font-medium leading-tight ${s.sub} ${
              light ? 'text-blue-200' : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            Smart Energy Platform
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default Logo;
