import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { HiLockClosed, HiArrowLeft } from 'react-icons/hi';
import { MdLockReset } from 'react-icons/md';

import { useAuth }         from '../contexts/AuthContext';
import AuthLayout          from '../components/AuthLayout';
import PasswordField       from '../components/PasswordField';
import Button              from '../components/Button';
import PasswordStrength    from '../components/PasswordStrength';

const schema = yup.object({
  password: yup.string()
    .min(8, 'Min. 8 characters')
    .matches(/[A-Z]/,        'Must include uppercase')
    .matches(/[a-z]/,        'Must include lowercase')
    .matches(/[0-9]/,        'Must include a number')
    .matches(/[^A-Za-z0-9]/, 'Must include special character')
    .required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
});

const ResetPassword = () => {
  const { resetPassword, pendingReset } = useAuth();
  const navigate = useNavigate();
  const [loading,  setLoading]  = useState(false);
  const [pwValue,  setPwValue]  = useState('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const password = watch('password', '');
  if (password !== pwValue) setPwValue(password);

  // Guard: if no pendingReset session, redirect
  if (!pendingReset) {
    return (
      <AuthLayout>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No reset session found. Please restart the process.</p>
          <Link to="/forgot-password" className="auth-link">Forgot Password</Link>
        </div>
      </AuthLayout>
    );
  }

  const onSubmit = async (data) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const result = resetPassword(data.password);
    setLoading(false);

    if (result.success) {
      await Swal.fire({
        icon:              'success',
        title:             '🎉 Password Reset!',
        text:              'Your password has been updated successfully. Please login with your new password.',
        confirmButtonText: 'Go to Login',
        confirmButtonColor: '#22C55E',
        timer:             3000,
        timerProgressBar:  true,
      });
      navigate('/login');
    } else {
      Swal.fire({
        icon:              'error',
        title:             'Reset Failed',
        text:              'Something went wrong. Please try again.',
        confirmButtonColor: '#EF4444',
      });
    }
  };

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
        <div className="w-16 h-16 rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center mb-5">
          <MdLockReset size={32} className="text-success" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          Reset Password
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 leading-relaxed">
          Create a new secure password for your account.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col gap-4"
        >
          {/* New Password */}
          <div>
            <PasswordField
              id="password"
              label="New Password"
              placeholder="Enter a strong password"
              icon={HiLockClosed}
              error={errors.password?.message}
              {...register('password')}
            />
            <PasswordStrength password={pwValue} />
          </div>

          {/* Confirm Password */}
          <PasswordField
            id="confirmPassword"
            label="Confirm New Password"
            placeholder="Repeat your new password"
            icon={HiLockClosed}
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <Button type="submit" loading={loading} className="mt-2">
            <MdLockReset size={18} />
            Reset Password
          </Button>
        </motion.div>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
