import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import Swal from 'sweetalert2';
import {
  MdNotifications,
  MdLightMode,
  MdDarkMode,
  MdMenu,
  MdSearch,
  MdPerson,
  MdSettings,
  MdHelpOutline,
  MdLogout,
  MdChevronRight,
} from 'react-icons/md';

const TopNavbar = ({ onMenuClick, sidebarCollapsed }) => {
  const { currentUser, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [time, setTime] = useState(new Date());
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  // Live Clock
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Time-based Greeting
  const getGreeting = () => {
    const hours = time.getHours();
    if (hours >= 5 && hours < 12) return 'Good Morning';
    if (hours >= 12 && hours < 17) return 'Good Afternoon';
    if (hours >= 17 && hours < 22) return 'Good Evening';
    return 'Good Night';
  };

  // Formatted Date
  const formatDate = () => {
    return time.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Formatted Time
  const formatTime = () => {
    return time.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const handleLogout = () => {
    setShowProfileDropdown(false);
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to sign out of your account?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, Sign Out',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#2563EB',
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    }).then((result) => {
      if (result.isConfirmed) {
        logout();
        navigate('/login', { replace: true });
      }
    });
  };

  // Mock Notifications
  const mockNotifs = [
    { id: 1, text: 'High energy consumption detected in the last hour.', time: '5m ago', unread: true },
    { id: 2, text: 'Voltage dropped to 195V for 3 seconds.', time: '2h ago', unread: true },
    { id: 3, text: 'Your monthly consumption prediction is ready.', time: '5h ago', unread: false },
  ];

  return (
    <header className="bg-white dark:bg-darkcard border-b border-gray-100 dark:border-darkborder h-16 flex items-center justify-between px-6 sticky top-0 z-10 transition-colors duration-300">
      {/* Left Area: Toggle & Greeting */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white p-1 rounded-lg hover:bg-gray-50 dark:hover:bg-darkbg transition-colors"
        >
          <MdMenu size={24} />
        </button>

        <div className="hidden md:flex flex-col">
          <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider leading-none">
            {formatDate()}
          </span>
          <span className="text-sm font-black text-gray-800 dark:text-white mt-1">
            {getGreeting()}, <span className="text-primary-500">{currentUser?.name?.split(' ')[0]}</span> 👋
          </span>
        </div>
      </div>

      {/* Center Area: Live Clock (Only on desktop) */}
      <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-50 dark:bg-darkbg border border-gray-100 dark:border-darkborder text-xs font-mono font-bold text-gray-600 dark:text-gray-400">
        <span>⏰</span>
        <span className="tabular-nums">{formatTime()}</span>
      </div>

      {/* Right Area: Tools, Notification, Theme, Profile */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Search Input (UI Only) */}
        <div className="relative hidden sm:block">
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-48 xl:w-64 pl-10 pr-4 py-1.5 text-xs font-medium bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
          />
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-darkbg transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
        </button>

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-darkbg transition-colors relative"
          >
            <MdNotifications size={20} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-white dark:ring-darkcard animate-pulse" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder rounded-2xl shadow-xl z-30 py-2"
              >
                <div className="px-4 py-2 border-b border-gray-50 dark:border-darkborder flex items-center justify-between">
                  <span className="font-bold text-sm text-gray-800 dark:text-white">Notifications</span>
                  <Link to="/user/alerts" onClick={() => setShowNotifications(false)} className="text-[10px] font-bold text-primary-500 hover:underline">
                    View All
                  </Link>
                </div>
                <div className="max-h-60 overflow-y-auto custom-scrollbar">
                  {mockNotifs.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 border-b border-gray-50 dark:border-darkborder last:border-b-0 hover:bg-gray-50 dark:hover:bg-darkbg/50 transition-colors cursor-pointer ${
                        n.unread ? 'bg-primary-50/20 dark:bg-primary-950/10' : ''
                      }`}
                    >
                      <p className="text-xs text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                        {n.text}
                      </p>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1 block">
                        {n.time}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative border-l border-gray-100 dark:border-darkborder pl-2 md:pl-4" ref={dropdownRef}>
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-2 focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-primary text-white flex items-center justify-center font-bold text-sm shadow-md">
              {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="hidden xl:flex flex-col text-left">
              <span className="text-xs font-bold text-gray-800 dark:text-white leading-none">
                {currentUser?.name || 'User'}
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium mt-0.5">
                {currentUser?.role === 'admin' ? 'Administrator' : 'Consumer Account'}
              </span>
            </div>
          </button>

          <AnimatePresence>
            {showProfileDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-56 bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder rounded-2xl shadow-xl z-30 py-2 overflow-hidden"
              >
                {/* Header info */}
                <div className="px-4 py-3 bg-gray-50/50 dark:bg-darkbg/50 border-b border-gray-50 dark:border-darkborder">
                  <p className="text-xs font-bold text-gray-800 dark:text-white truncate">{currentUser?.name}</p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">{currentUser?.email}</p>
                </div>

                {/* Menu items */}
                <div className="p-1.5 space-y-0.5">
                  <Link
                    to="/user/profile"
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-darkbg hover:text-primary-600 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MdPerson size={16} />
                      <span>My Profile</span>
                    </div>
                    <MdChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>

                  <Link
                    to="/user/settings"
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-darkbg hover:text-primary-600 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MdSettings size={16} />
                      <span>Settings</span>
                    </div>
                    <MdChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>

                  <Link
                    to="/user/help-support"
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-darkbg hover:text-primary-600 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MdHelpOutline size={16} />
                      <span>Help & Support</span>
                    </div>
                    <MdChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </div>

                <div className="border-t border-gray-50 dark:border-darkborder p-1.5 mt-1.5">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-danger hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                  >
                    <MdLogout size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
