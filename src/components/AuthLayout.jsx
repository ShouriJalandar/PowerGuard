import { motion } from 'framer-motion';
import BackgroundSection from './BackgroundSection';

const pageVariants = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -30 },
};

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-lightbg dark:bg-darkbg flex items-center justify-center p-4 lg:p-0">
      <div className="w-full max-w-6xl min-h-screen lg:min-h-0 lg:h-[90vh] flex overflow-hidden lg:rounded-2xl shadow-card dark:shadow-card-dark">
        {/* Left: 45% – branding + background image */}
        <div className="hidden lg:block lg:w-[45%] shrink-0">
          <BackgroundSection />
        </div>

        {/* Right: 55% – auth card */}
        <div className="w-full lg:w-[55%] bg-white dark:bg-darkcard flex flex-col overflow-y-auto">
          <motion.div
            key={title}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full max-w-md px-8 py-10 my-auto mx-auto"
          >
            {/* Mobile logo (only visible on small screens) */}
            <div className="lg:hidden flex items-center justify-center mb-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <span className="text-white text-lg font-black">⚡</span>
                </div>
                <span className="text-xl font-black text-gray-900 dark:text-white">
                  Power<span className="text-primary-600">Guard</span>
                </span>
              </div>
            </div>

            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
