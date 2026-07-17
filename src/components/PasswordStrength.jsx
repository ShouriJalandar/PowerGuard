const getStrength = (password) => {
  let score = 0;
  const checks = {
    length:    password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number:    /[0-9]/.test(password),
    special:   /[^A-Za-z0-9]/.test(password),
  };
  score = Object.values(checks).filter(Boolean).length;

  const levels = [
    { label: 'Very Weak', color: 'bg-danger',            textColor: 'text-danger'          },
    { label: 'Weak',      color: 'bg-orange-500',        textColor: 'text-orange-500'       },
    { label: 'Fair',      color: 'bg-warning',           textColor: 'text-warning'          },
    { label: 'Strong',    color: 'bg-success',           textColor: 'text-success'          },
    { label: 'Very Strong', color: 'bg-emerald-400',     textColor: 'text-emerald-400'      },
  ];

  return { score, checks, ...levels[Math.max(0, score - 1)] };
};

import { motion, AnimatePresence } from 'framer-motion';
import { MdCheckCircle } from 'react-icons/md';

const Requirement = ({ met, label }) => (
  <li className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${met ? 'text-success' : 'text-gray-400 dark:text-gray-500'}`}>
    <div className="w-4 h-4 flex items-center justify-center">
      <AnimatePresence mode="wait">
        {met ? (
          <motion.div
            key="met"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
          >
            <MdCheckCircle size={16} className="text-success" />
          </motion.div>
        ) : (
          <motion.span
            key="unmet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-base leading-none text-gray-300 dark:text-gray-600"
          >
            ○
          </motion.span>
        )}
      </AnimatePresence>
    </div>
    {label}
  </li>
);

const PasswordStrength = ({ password = '' }) => {
  if (!password) return null;

  const { score, checks, label, color, textColor } = getStrength(password);

  return (
    <div className="mt-2">
      {/* Bar */}
      <div className="flex gap-1 mb-1.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`strength-bar flex-1 ${i <= score ? color : 'bg-gray-200 dark:bg-darkborder'}`}
          />
        ))}
      </div>
      <div className={`text-xs font-semibold ${textColor} mb-2`}>{label}</div>

      {/* Requirements */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
        <Requirement met={checks.length}    label="Min. 8 characters" />
        <Requirement met={checks.uppercase} label="Uppercase letter"   />
        <Requirement met={checks.lowercase} label="Lowercase letter"   />
        <Requirement met={checks.number}    label="Number"             />
        <Requirement met={checks.special}   label="Special character"  />
      </ul>
    </div>
  );
};

export { getStrength };
export default PasswordStrength;
