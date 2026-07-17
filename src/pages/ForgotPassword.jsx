import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { HiMail, HiArrowLeft } from 'react-icons/hi';
import { MdSendToMobile } from 'react-icons/md';

import { useAuth }    from '../contexts/AuthContext';
import AuthLayout     from '../components/AuthLayout';
import InputField     from '../components/InputField';
import Button         from '../components/Button';

const schema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
});

const ForgotPassword = () => {
  const { sendForgotOtp } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const result = sendForgotOtp(data.email);
    setLoading(false);

    if (!result.success) {
      Swal.fire({
        icon:              'error',
        title:             'Email Not Found',
        text:              'No account is associated with this email address.',
        confirmButtonColor: '#EF4444',
      });
      return;
    }

    await Swal.fire({
      icon:  'info',
      title: '📱 Demo OTP Generated',
      html: `<p class="text-sm text-gray-600">OTP has been <b>"sent"</b> to <b>${data.email}</b></p>
             <div class="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
               <p class="text-xs text-blue-500 uppercase tracking-wider font-semibold mb-1">Demo OTP (frontend only)</p>
               <p class="text-4xl font-black text-blue-600 tracking-[0.3em]">${result.otp}</p>
             </div>`,
      confirmButtonText:  'Verify OTP →',
      confirmButtonColor: '#2563eb',
    });

    navigate('/otp-verification', { state: { purpose: 'forgot', email: data.email } });
  };

  return (
    <AuthLayout>
      {/* Back button */}
      <Link
        to="/login"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors mb-6 group"
      >
        <HiArrowLeft className="group-hover:-translate-x-1 transition-transform duration-200" size={16} />
        Back to Login
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 flex items-center justify-center mb-5">
          <MdSendToMobile size={32} className="text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          Forgot Password?
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 leading-relaxed">
          No worries! Enter your registered email address and we'll send you a verification code to reset your password.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col gap-4"
        >
          <InputField
            id="email"
            label="Registered Email Address"
            type="email"
            placeholder="you@powerguard.com"
            icon={HiMail}
            error={errors.email?.message}
            {...register('email')}
          />

          <Button type="submit" loading={loading} className="mt-2">
            <MdSendToMobile size={18} />
            Send Verification Code
          </Button>
        </motion.div>
      </form>

      {/* Steps indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 p-4 rounded-2xl bg-gray-50 dark:bg-darkbg border border-gray-100 dark:border-darkborder"
      >
        <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider mb-3">
          Reset Steps
        </p>
        <div className="flex items-center gap-0">
          {['Enter Email', 'Verify OTP', 'Reset Password'].map((step, i) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                  ${i === 0 ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-darkborder text-gray-400 dark:text-gray-600'}`}>
                  {i + 1}
                </div>
                <span className={`text-xs mt-1 font-medium text-center leading-tight
                  ${i === 0 ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-600'}`}>
                  {step}
                </span>
              </div>
              {i < 2 && <div className="flex-1 h-px bg-gray-200 dark:bg-darkborder mb-4" />}
            </div>
          ))}
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default ForgotPassword;
