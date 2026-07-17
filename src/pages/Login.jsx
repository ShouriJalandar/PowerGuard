import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { HiMail, HiLockClosed, HiShieldCheck, HiUser } from 'react-icons/hi';
import { MdAdminPanelSettings } from 'react-icons/md';

import { useAuth } from '../contexts/AuthContext';
import AuthLayout   from '../components/AuthLayout';
import InputField   from '../components/InputField';
import PasswordField from '../components/PasswordField';
import Button       from '../components/Button';
import Divider      from '../components/Divider';

const schema = yup.object({
  email:    yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

const Login = () => {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [loading, setLoading]       = useState(false);
  const [remember, setRemember]     = useState(false);
  const [activeRole, setActiveRole] = useState('user');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    const savedEmail = localStorage.getItem('pg_remembered_email');
    if (savedEmail) {
      setValue('email', savedEmail);
      setRemember(true);
    }
  }, [setValue]);

  // Fill demo credentials when role tab changes
  const switchRole = (role) => {
    setActiveRole(role);
    if (role === 'user') {
      setValue('email',    'user@powerguard.com');
      setValue('password', '123456');
    } else {
      setValue('email',    'admin@powerguard.com');
      setValue('password', 'admin123');
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000)); // simulate async

    const result = login(data.email, data.password, remember);
    setLoading(false);

    if (result.success) {
      if (remember) {
        localStorage.setItem('pg_remembered_email', data.email);
      } else {
        localStorage.removeItem('pg_remembered_email');
      }

      await Swal.fire({
        icon:              'success',
        title:             'Login Successful!',
        html:              `Welcome back, <b>${result.user.name}</b>!`,
        confirmButtonText: 'Continue',
        confirmButtonColor: '#2563eb',
        timer:             2000,
        timerProgressBar:  true,
        showClass: { popup: 'animate__animated animate__fadeInDown' },
        background:        document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
        color:             document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
      });
      navigate(`/${result.user.role}/dashboard`, { replace: true });
    } else {
      Swal.fire({
        icon:              'error',
        title:             'Login Failed',
        text:              result.message,
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#EF4444',
        background:        document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
        color:             document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
      });
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-1.5 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-full px-3 py-1 mb-4">
          <HiShieldCheck className="text-primary-600 dark:text-primary-400" size={14} />
          <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold">Secure Login</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          Welcome Back!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Please login to your PowerGuard account
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          {/* Email */}
          <InputField
            id="email"
            label="Email Address"
            type="email"
            placeholder="you@powerguard.com"
            icon={HiMail}
            error={errors.email?.message}
            {...register('email')}
          />

          {/* Password */}
          <PasswordField
            id="password"
            label="Password"
            placeholder="Enter your password"
            icon={HiLockClosed}
            error={errors.password?.message}
            {...register('password')}
          />

          {/* Remember me + Forgot Password */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">
                Remember me
              </span>
            </label>
            <Link to="/forgot-password" className="auth-link text-sm">
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <Button type="submit" loading={loading}>
            <HiShieldCheck size={18} />
            Sign In Securely
          </Button>
        </motion.div>
      </form>

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-6 mb-4"
      >
        <Divider text="Login As" />

        {/* Role selector */}
        <div className="flex flex-wrap sm:flex-nowrap gap-3 mt-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => switchRole('user')}
            className={`role-btn ${activeRole === 'user' ? 'role-btn-active' : 'role-btn-inactive'}`}
          >
            <div className="flex items-center justify-center gap-2">
              <HiUser size={16} />
              <span>User</span>
            </div>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => switchRole('admin')}
            className={`role-btn ${activeRole === 'admin' ? 'role-btn-active' : 'role-btn-inactive'}`}
          >
            <div className="flex items-center justify-center gap-2">
              <MdAdminPanelSettings size={18} />
              <span>Admin</span>
            </div>
          </motion.button>
        </div>

        {/* Demo credentials hint */}
        <motion.div
          key={activeRole}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-3 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-900 overflow-hidden"
        >
          <p className="text-xs text-primary-700 dark:text-primary-300 font-medium">
            🔑 Demo {activeRole === 'user' ? 'User' : 'Admin'}:{' '}
            <code className="font-mono">
              {activeRole === 'user' ? 'user@powerguard.com / 123456' : 'admin@powerguard.com / admin123'}
            </code>
          </p>
        </motion.div>
      </motion.div>

      {/* Sign Up link */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-gray-500 dark:text-gray-400"
      >
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="auth-link">
          Create Account
        </Link>
      </motion.p>
    </AuthLayout>
  );
};

export default Login;
