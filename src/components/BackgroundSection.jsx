import { motion } from 'framer-motion';
import { MdElectricBolt, MdCheck } from 'react-icons/md';

const BackgroundSection = () => {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Background Image */}
      <img
        src="/tower_bg.jpg"
        alt="Electricity transmission towers"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />

      {/* Dark blue transparent overlay */}
      <div className="absolute inset-0 bg-blue-950/85 dark:bg-slate-950/90" />

      {/* Content container */}
      <div className="relative z-10 h-full flex flex-col justify-between px-10 py-12">
        {/* Top: Logo & Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/20">
              <MdElectricBolt size={26} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight uppercase">
                Power<span className="text-primary-400">Guard</span>
              </h1>
              <p className="text-blue-300/60 text-[10px] font-bold uppercase tracking-wider">Smart Grid Platform</p>
            </div>
          </div>

          {/* Subtitle */}
          <div className="mt-4">
            <p className="text-blue-200/90 text-sm font-semibold tracking-wide leading-relaxed">
              Smart Electricity Monitoring
              <br />
              &amp;
              <br />
              Theft Detection System
            </p>
          </div>
        </motion.div>

        {/* Center: Simplified Feature List */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-4 my-auto mt-12"
        >
          {[
            'Real-time Monitoring',
            'Smart Alerts',
            'Secure Future'
          ].map((feat) => (
            <div
              key={feat}
              className="flex items-center gap-3.5 group cursor-default transition-all duration-200"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-all duration-200">
                <MdCheck size={16} />
              </div>
              <span className="text-blue-100 text-sm font-medium group-hover:text-white transition-colors duration-200">
                {feat}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Bottom: Version & Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-between border-t border-white/5 pt-4 text-[10px] text-blue-400/40 font-bold uppercase tracking-widest"
        >
          <span>Version 1.0</span>
          <span>© 2026 PowerGuard</span>
        </motion.div>
      </div>
    </div>
  );
};

export default BackgroundSection;
