import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { HiArrowLeft, HiRefresh, HiShieldCheck } from 'react-icons/hi';
import { MdVerified } from 'react-icons/md';

import { useAuth }  from '../contexts/AuthContext';
import AuthLayout   from '../components/AuthLayout';
import OTPInput     from '../components/OTPInput';
import Button       from '../components/Button';

const TIMER_SECONDS = 120;

const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

const OTPVerification = () => {
  const { verifyOtp, resendOtp, otpSession } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const { purpose = 'signup', email = '' } = location.state || {};

  const [otp,       setOtp]       = useState('');
  const [timer,     setTimer]     = useState(TIMER_SECONDS);
  const [loading,   setLoading]   = useState(false);
  const [otpError,  setOtpError]  = useState(false);
  const [canResend, setCanResend] = useState(false);

  // Countdown
  useEffect(() => {
    if (timer <= 0) { setCanResend(true); return; }
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const handleVerify = useCallback(async () => {
    if (otp.length < 6) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const result = verifyOtp(otp);
    setLoading(false);

    if (result.success) {
      setOtpError(false);
      await Swal.fire({
        icon:              'success',
        title:             '✅ Verification Successful!',
        text:              purpose === 'signup'
          ? 'Your account has been created successfully!'
          : 'OTP verified! Now reset your password.',
        confirmButtonText: purpose === 'signup' ? 'Go to Login' : 'Reset Password',
        confirmButtonColor: '#22C55E',
        timer:             3000,
        timerProgressBar:  true,
      });

      if (purpose === 'signup') {
        navigate('/login');
      } else {
        navigate('/reset-password');
      }
    } else {
      setOtpError(true);
      Swal.fire({
        icon:              'error',
        title:             'Invalid OTP',
        text:              result.message || 'The OTP you entered is incorrect.',
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#EF4444',
      });
      setOtp('');
    }
  }, [otp, verifyOtp, purpose, navigate]);

  const handleResend = async () => {
    const newOtp = resendOtp();
    setTimer(TIMER_SECONDS);
    setCanResend(false);
    setOtp('');
    setOtpError(false);

    Swal.fire({
      icon:  'info',
      title: '📱 New OTP Generated',
      html: `<div class="p-4 bg-blue-50 rounded-xl border border-blue-200 mt-2">
               <p class="text-xs text-blue-500 uppercase tracking-wider font-semibold mb-1">New Demo OTP</p>
               <p class="text-4xl font-black text-blue-600 tracking-[0.3em]">${newOtp}</p>
             </div>`,
      confirmButtonText:  'Got it!',
      confirmButtonColor: '#2563eb',
      timer:              5000,
    });
  };

  // If no OTP session, redirect back
  if (!otpSession) {
    return (
      <AuthLayout>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No active OTP session found.</p>
          <Link to="/login" className="auth-link font-semibold">Return to Login</Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors mb-6 group"
      >
        <HiArrowLeft className="group-hover:-translate-x-1 transition-transform duration-200" size={16} />
        Go Back
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 flex items-center justify-center mb-5">
          <MdVerified size={32} className="text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          OTP Verification
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 leading-relaxed">
          Enter the 6-digit code sent to <br />
          <span className="font-semibold text-gray-700 dark:text-gray-200">{email}</span>
        </p>
      </motion.div>

      {/* OTP Inputs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="mb-6"
      >
        <OTPInput
          value={otp}
          onChange={(val) => { setOtp(val); setOtpError(false); }}
          error={otpError}
          disabled={loading}
        />
      </motion.div>

      {/* Timer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-2">
          <div
            className={`text-2xl font-black font-mono tabular-nums
              ${timer <= 30 ? 'text-danger' : 'text-primary-600 dark:text-primary-400'}`}
          >
            {formatTime(timer)}
          </div>
          <span className="text-sm text-gray-400">remaining</span>
        </div>

        <button
          type="button"
          onClick={handleResend}
          disabled={!canResend}
          className={`flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 ${
            canResend
              ? 'text-primary-600 dark:text-primary-400 hover:text-primary-700 cursor-pointer'
              : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
          }`}
        >
          <HiRefresh size={16} className={canResend ? 'hover:rotate-180 transition-transform duration-300' : ''} />
          Resend OTP
        </button>
      </motion.div>

      {/* Progress bar for timer */}
      <div className="h-1 bg-gray-100 dark:bg-darkborder rounded-full mb-6 overflow-hidden">
        <motion.div
          className={`h-full rounded-full transition-colors duration-500 ${timer <= 30 ? 'bg-danger' : 'bg-gradient-primary'}`}
          style={{ width: `${(timer / TIMER_SECONDS) * 100}%` }}
          transition={{ duration: 1 }}
        />
      </div>

      {/* Verify Button */}
      <Button
        onClick={handleVerify}
        loading={loading}
        disabled={otp.length < 6}
      >
        <HiShieldCheck size={18} />
        Verify OTP
      </Button>

      <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4">
        Didn't receive anything? Check your spam folder or resend.
      </p>
    </AuthLayout>
  );
};

export default OTPVerification;
