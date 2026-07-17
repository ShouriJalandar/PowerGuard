import { motion } from 'framer-motion';
import { useState } from 'react';

const Button = ({
  children,
  type = 'button',
  onClick,
  loading = false,
  disabled = false,
  variant = 'primary',
  className = '',
  fullWidth = true,
  size = 'md',
}) => {
  const [ripples, setRipples] = useState([]);

  const baseClass =
    variant === 'primary' ? 'btn-primary relative overflow-hidden' : 'btn-secondary relative overflow-hidden';

  const sizeClass = size === 'sm' ? 'py-2 px-4 text-xs' : '';

  const handleClick = (e) => {
    if (disabled || loading) return;
    
    // Ripple effect logic
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const newRipple = { x, y, size, id: Date.now() };
    
    setRipples((prev) => [...prev, newRipple]);
    
    if (onClick) onClick(e);
  };

  const handleAnimationEnd = (id) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.025, boxShadow: '0 10px 25px -5px rgba(37,99,235,0.5)' } : {}}
      whileTap={!disabled && !loading ? { scale: 0.96 } : {}}
      className={`${baseClass} ${sizeClass} ${!fullWidth ? 'w-auto' : ''} ${className}`}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="ripple-span"
          style={{
            top: ripple.y,
            left: ripple.x,
            width: ripple.size,
            height: ripple.size,
          }}
          onAnimationEnd={() => handleAnimationEnd(ripple.id)}
        />
      ))}
      {loading ? (
        <>
          <svg
            className="animate-spin h-4 w-4 text-current"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          <span className="relative z-10">Processing...</span>
        </>
      ) : (
        <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      )}
    </motion.button>
  );
};

export default Button;
