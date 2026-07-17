import { forwardRef, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdCheckCircle } from 'react-icons/md';

const InputField = forwardRef(
  (
    {
      id,
      label,
      type = 'text',
      placeholder,
      icon: Icon,
      error,
      className = '',
      rightElement,
      value,
      onChange,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const localRef = useRef(null);
    const [focused, setFocused] = useState(false);
    const [inputValue, setInputValue] = useState('');

    // Synchronize programmatic inputs (autofills, role switch presets)
    useEffect(() => {
      if (localRef.current && localRef.current.value !== inputValue) {
        setInputValue(localRef.current.value);
      }
    });

    const handleChange = (e) => {
      setInputValue(e.target.value);
      if (onChange) onChange(e);
      if (rest.onChange) rest.onChange(e);
    };

    const handleBlur = (e) => {
      setFocused(false);
      if (onBlur) onBlur(e);
      if (rest.onBlur) rest.onBlur(e);
    };

    const setRefs = (el) => {
      localRef.current = el;
      if (ref) {
        if (typeof ref === 'function') ref(el);
        else ref.current = el;
      }
    };

    const hasValue = inputValue.length > 0;
    const isFloating = focused || hasValue;

    // Email validation logic for the green check
    const isEmailValid = type === 'email' && !error && hasValue && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputValue);

    return (
      <div className={`w-full relative pt-2 ${className}`}>
        <div className="relative group">
          {/* Left icon */}
          {Icon && (
            <span className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 transition-colors duration-300 ${focused ? 'text-primary-500' : 'text-gray-400 dark:text-gray-500'} pointer-events-none`}>
              <Icon size={18} />
            </span>
          )}

          <input
            id={id}
            ref={setRefs}
            type={type}
            value={value}
            onChange={handleChange}
            onFocus={() => setFocused(true)}
            onBlur={handleBlur}
            className={`w-full rounded-xl text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-darkbg text-sm font-medium outline-none pt-6 pb-2 pl-12 pr-4 border-2 ${
              error
                ? 'border-danger focus:border-danger focus:ring-4 focus:ring-danger/10'
                : 'border-gray-200 dark:border-darkborder hover:border-gray-300 dark:hover:border-darkborder focus:border-primary-500 dark:focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10'
            } ${
              rightElement || isEmailValid ? 'pr-12' : ''
            } transition-all duration-300 ease-in-out focus:bg-white dark:focus:bg-darkcard ${
              isFloating ? 'placeholder-gray-400 dark:placeholder-gray-500' : 'placeholder-transparent'
            }`}
            placeholder={placeholder}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            {...rest}
          />
          
          {/* Floating Label */}
          {label && (
            <label 
              htmlFor={id} 
              className={`absolute left-12 transition-all duration-300 ease-in-out pointer-events-none origin-left ${
                isFloating 
                  ? 'top-1.5 text-[10px] text-primary-600 dark:text-primary-400 font-bold tracking-wide uppercase' 
                  : 'top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400 font-medium'
              }`}
            >
              {label}
            </label>
          )}

          {/* Right element (e.g. show/hide or email check) */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <AnimatePresence>
              {isEmailValid && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                >
                  <MdCheckCircle size={20} className="text-success" />
                </motion.div>
              )}
            </AnimatePresence>
            {rightElement}
          </div>
        </div>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.p
              id={`${id}-error`}
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="text-xs text-danger font-medium flex items-center gap-1 overflow-hidden"
              role="alert"
            >
              <span className="animate-shake inline-block">⚠</span> {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

InputField.displayName = 'InputField';
export default InputField;
