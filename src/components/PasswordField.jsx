import { useState, useEffect } from 'react';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import { MdKeyboardCapslock } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import InputField from './InputField';

const PasswordField = ({ id, label, placeholder, icon, error, className = '', ...rest }) => {
  const [show, setShow] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.getModifierState) {
        setCapsLock(e.getModifierState('CapsLock'));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyDown);
    };
  }, []);

  const toggle = (
    <div className="flex items-center gap-2">
      <AnimatePresence>
        {capsLock && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-warning flex items-center"
            title="Caps Lock is ON"
          >
            <MdKeyboardCapslock size={20} />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        whileTap={{ scale: 0.8 }}
        onClick={() => setShow((p) => !p)}
        className="text-gray-400 dark:text-gray-500 hover:text-primary-500 transition-colors duration-150 focus:outline-none"
        aria-label={show ? 'Hide password' : 'Show password'}
      >
        <motion.div
          initial={false}
          animate={{ rotate: show ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {show ? <HiEyeOff size={18} /> : <HiEye size={18} />}
        </motion.div>
      </motion.button>
    </div>
  );

  return (
    <InputField
      id={id}
      label={label}
      type={show ? 'text' : 'password'}
      placeholder={placeholder}
      icon={icon}
      error={error}
      className={className}
      rightElement={toggle}
      {...rest}
    />
  );
};

export default PasswordField;
