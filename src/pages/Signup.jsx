import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import {
  HiUser, HiMail, HiPhone, HiLockClosed, HiIdentification, HiRefresh,
} from 'react-icons/hi';
import { MdElectricMeter, MdCheckCircle } from 'react-icons/md';

import { useAuth }         from '../contexts/AuthContext';
import AuthLayout          from '../components/AuthLayout';
import InputField          from '../components/InputField';
import PasswordField       from '../components/PasswordField';
import Button              from '../components/Button';
import PasswordStrength    from '../components/PasswordStrength';
import Modal               from '../components/Modal';
import OTPInput            from '../components/OTPInput';

const schema = yup.object({
  name:            yup.string().min(3, 'Name must be at least 3 characters').required('Full name is required'),
  email:           yup.string().email('Enter a valid email').required('Email is required'),
  phone:           yup.string().matches(/^\d{10}$/, 'Must be exactly 10 digits').required('Phone is required'),
  consumerId:      yup.string().min(3, 'Min. 3 characters').required('Consumer ID is required'),
  meterNumber:     yup.string().min(3, 'Min. 3 characters').required('Meter number is required'),
  password:        yup.string()
    .min(8, 'Min. 8 characters')
    .matches(/[A-Z]/,        'Must include uppercase letter')
    .matches(/[a-z]/,        'Must include lowercase letter')
    .matches(/[0-9]/,        'Must include a number')
    .matches(/[^A-Za-z0-9]/, 'Must include special character')
    .required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
  terms:           yup.boolean().oneOf([true], 'You must accept the terms'),
});

const TIMER_SECONDS = 120;

const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

const Signup = () => {
  const { sendSignupOtp, verifyOtp, resendOtp, otpSession } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading]   = useState(false);
  const [pwValue, setPwValue]   = useState('');
  
  // Modal & OTP State
  const [showModal, setShowModal] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [demoOtp, setDemoOtp] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const password = watch('password', '');
  const email = watch('email', '');
  if (password !== pwValue) setPwValue(password);

  // Countdown Timer
  useEffect(() => {
    if (!showModal || verificationSuccess) return;
    if (timer <= 0) { setCanResend(true); return; }
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer, showModal, verificationSuccess]);

  const onSubmit = async (data) => {
    setLoading(true);
    setSendingEmail(true);
    await new Promise((r) => setTimeout(r, 2000)); // Simulate sending email for 2 seconds

    const pendingUser = {
      id:          Date.now(),
      role:        'user',
      name:        data.name,
      email:       data.email,
      phone:       data.phone,
      consumerId:  data.consumerId,
      meterNumber: data.meterNumber,
      password:    data.password,
    };

    const otp = sendSignupOtp(pendingUser);
    setDemoOtp(otp);
    setTimer(TIMER_SECONDS);
    setCanResend(false);
    setOtpValue('');
    setOtpError(false);
    
    setSendingEmail(false);
    setLoading(false);
    setShowModal(true);
  };

  const handleVerify = useCallback(async (code) => {
    if (code.length < 6) return;
    
    setIsVerifying(true);
    await new Promise((r) => setTimeout(r, 800)); // Simulate verifying
    
    const result = verifyOtp(code);
    setIsVerifying(false);

    if (result.success) {
      setOtpError(false);
      setVerificationSuccess(true);
      
      // Wait for success animation then close modal and redirect
      setTimeout(() => {
        setShowModal(false);
        navigate('/login');
      }, 2000);
    } else {
      setOtpError(true);
      setShakeKey(prev => prev + 1); // Trigger shake
      setOtpValue('');
    }
  }, [verifyOtp, navigate]);

  // Auto verify when 6 digits are entered
  useEffect(() => {
    if (otpValue.length === 6 && !isVerifying && !verificationSuccess) {
      handleVerify(otpValue);
    }
  }, [otpValue, isVerifying, verificationSuccess, handleVerify]);

  const handleResend = () => {
    const newOtp = resendOtp();
    setDemoOtp(newOtp);
    setTimer(TIMER_SECONDS);
    setCanResend(false);
    setOtpValue('');
    setOtpError(false);
  };

  return (
    <AuthLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Create Account</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Register your PowerGuard account in minutes</p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col gap-4">
          <InputField id="name" label="Full Name" placeholder="John Doe" icon={HiUser} error={errors.name?.message} {...register('name')} />
          <InputField id="email" label="Email Address" type="email" placeholder="you@example.com" icon={HiMail} error={errors.email?.message} {...register('email')} />
          <InputField id="phone" label="Phone Number" type="tel" placeholder="9876543210" icon={HiPhone} error={errors.phone?.message} {...register('phone')} />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InputField id="consumerId" label="Consumer ID" placeholder="CID-12345" icon={HiIdentification} error={errors.consumerId?.message} {...register('consumerId')} />
            <InputField id="meterNumber" label="Meter Number" placeholder="MTR-98765" icon={MdElectricMeter} error={errors.meterNumber?.message} {...register('meterNumber')} />
          </div>

          <div>
            <PasswordField id="password" label="Password" placeholder="Create a strong password" icon={HiLockClosed} error={errors.password?.message} {...register('password')} />
            <PasswordStrength password={pwValue} />
          </div>

          <PasswordField id="confirmPassword" label="Confirm Password" placeholder="Repeat your password" icon={HiLockClosed} error={errors.confirmPassword?.message} {...register('confirmPassword')} />

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <input type="checkbox" {...register('terms')} className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer" />
              <span className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                I agree to the{' '}
                <Link to="/terms" className="auth-link">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy-policy" className="auth-link">Privacy Policy</Link>
              </span>
            </label>
            {errors.terms && <p className="mt-1.5 text-xs text-danger font-medium">⚠ {errors.terms.message}</p>}
          </div>

          <Button type="submit" loading={loading} className="mt-1">
            {sendingEmail ? 'Sending verification email...' : 'Create My Account'}
          </Button>
        </motion.div>
      </form>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
        Already have an account? <Link to="/login" className="auth-link">Sign In</Link>
      </motion.p>

      {/* Developer Demo Card */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed top-6 right-6 z-[60] bg-white dark:bg-darkcard border border-gray-200 dark:border-darkborder rounded-xl shadow-2xl p-4 w-72"
          >
            <div className="flex items-center justify-between mb-3 border-b border-gray-100 dark:border-darkborder pb-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Developer Demo</span>
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Generated OTP for <span className="font-semibold">{email}</span></p>
            <div className="text-3xl font-black text-primary-600 dark:text-primary-400 tracking-[0.25em] text-center bg-primary-50 dark:bg-primary-900/20 rounded-lg py-2">
              {demoOtp}
            </div>
            <p className="text-[10px] text-gray-400 text-center mt-2 italic">Use this OTP to verify your account</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OTP Verification Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="p-8 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {verificationSuccess ? (
              <motion.div
                key="success"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center py-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
                >
                  <MdCheckCircle className="text-success w-24 h-24 mb-4" />
                </motion.div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 text-center">Email Verified</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">Account Created Successfully</p>
              </motion.div>
            ) : (
              <motion.div
                key="verify"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mb-6">
                  <HiMail className="text-primary-600 dark:text-primary-400 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 text-center">Verify Your Email</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-8">
                  A verification code has been sent to<br />
                  <span className="font-semibold text-gray-900 dark:text-white">{email}</span>
                </p>

                <motion.div
                  key={shakeKey}
                  className={otpError ? "animate-shake" : ""}
                >
                  <OTPInput
                    value={otpValue}
                    onChange={(val) => { setOtpValue(val); setOtpError(false); }}
                    error={otpError}
                    disabled={isVerifying}
                  />
                </motion.div>

                {otpError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-danger text-sm font-semibold mt-4 text-center"
                  >
                    Incorrect OTP. Try Again.
                  </motion.p>
                )}

                {isVerifying && !otpError && (
                  <div className="flex items-center justify-center gap-2 mt-4 text-primary-600">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
                    <span className="text-sm font-semibold">Verifying...</span>
                  </div>
                )}

                <div className="w-full flex items-center justify-between mt-8">
                  <div className="flex items-center gap-2">
                    <div className={`text-xl font-bold font-mono tabular-nums ${timer <= 30 ? 'text-danger' : 'text-primary-600 dark:text-primary-400'}`}>
                      {formatTime(timer)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={!canResend || isVerifying}
                    className={`flex items-center gap-1 text-sm font-semibold transition-colors ${
                      canResend && !isVerifying
                        ? 'text-primary-600 hover:text-primary-700 cursor-pointer'
                        : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                    }`}
                  >
                    <HiRefresh className={canResend ? 'hover:rotate-180 transition-transform duration-300' : ''} />
                    Resend OTP
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Modal>
    </AuthLayout>
  );
};

export default Signup;
