import { useRef, useEffect } from 'react';

const OTPInput = ({ length = 6, value = '', onChange, error = false, disabled = false }) => {
  const inputsRef = useRef([]);

  // Sync individual boxes from the value string
  const digits = Array.from({ length }, (_, i) => value[i] || '');

  const focusAt = (idx) => {
    const el = inputsRef.current[idx];
    if (el) { el.focus(); el.select(); }
  };

  useEffect(() => { focusAt(0); }, []);

  const handleChange = (e, idx) => {
    const raw = e.target.value;
    // Accept only digits
    const char = raw.replace(/\D/g, '').slice(-1);
    const arr = [...digits];
    arr[idx] = char;
    const next = arr.join('');
    onChange(next);
    if (char && idx < length - 1) focusAt(idx + 1);
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace') {
      const arr = [...digits];
      if (arr[idx]) {
        arr[idx] = '';
        onChange(arr.join(''));
      } else if (idx > 0) {
        arr[idx - 1] = '';
        onChange(arr.join(''));
        focusAt(idx - 1);
      }
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      focusAt(idx - 1);
    } else if (e.key === 'ArrowRight' && idx < length - 1) {
      focusAt(idx + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    onChange(pasted.padEnd(length, '').slice(0, length));
    const nextIdx = Math.min(pasted.length, length - 1);
    focusAt(nextIdx);
  };

  return (
    <div className="flex gap-2.5 justify-center">
      {digits.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => (inputsRef.current[idx] = el)}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          disabled={disabled}
          onChange={(e) => handleChange(e, idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={`otp-input ${digit ? 'otp-filled' : ''} ${error ? 'otp-error' : ''} ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          aria-label={`OTP digit ${idx + 1}`}
        />
      ))}
    </div>
  );
};

export default OTPInput;
