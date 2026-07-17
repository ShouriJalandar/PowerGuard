import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';
import {
  MdDashboard,
  MdPeople,
  MdTimeline,
  MdSecurity,
  MdNotifications,
  MdFeedback,
  MdPowerOff,
  MdDescription,
  MdAnalytics,
  MdMessage,
  MdSettings,
  MdHelpOutline,
  MdLogout,
  MdElectricBolt,
} from 'react-icons/md';
import { HiX } from 'react-icons/hi';

const menuItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: MdDashboard },
  { path: '/admin/consumers', label: 'Consumers', icon: MdPeople },
  { path: '/admin/live-monitoring', label: 'Live Monitoring', icon: MdTimeline },
  { path: '/admin/theft-detection', label: 'Theft Detection', icon: MdSecurity },
  { path: '/admin/alerts', label: 'Alerts', icon: MdNotifications },
  { path: '/admin/complaints', label: 'Complaints', icon: MdFeedback },
  { path: '/admin/power-control', label: 'Power Control', icon: MdPowerOff },
  { path: '/admin/reports', label: 'Reports', icon: MdDescription },
  { path: '/admin/analytics', label: 'Analytics', icon: MdAnalytics },
  { path: '/admin/notifications', label: 'Notifications', icon: MdMessage },
  { path: '/admin/settings', label: 'Settings', icon: MdSettings },
  { path: '/admin/help', label: 'Help & FAQ', icon: MdHelpOutline },
];

const AdminSidebar = ({ collapsed, mobileOpen, onCloseMobile }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onCloseMobile && onCloseMobile();
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to sign out of the Admin portal?',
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

  const sidebarWidth = collapsed ? 'w-20' : 'w-64';

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white dark:bg-darkcard border-r border-gray-100 dark:border-darkborder transition-colors duration-300">
      {/* Logo */}
      <div className={`p-6 flex items-center justify-between ${collapsed ? 'justify-center' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow relative flex-shrink-0">
            <div className="absolute inset-0 rounded-xl bg-primary-400/20 animate-pulse-ring" />
            <MdElectricBolt size={22} className="text-white relative z-10" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <span className="font-black text-lg text-gray-900 dark:text-white leading-none tracking-tight">
                Power<span className="text-primary-500">Guard</span>
              </span>
              <span className="text-[10px] text-danger dark:text-red-400 font-bold tracking-widest uppercase mt-0.5">
                Admin Portal
              </span>
            </motion.div>
          )}
        </div>
        {mobileOpen && (
          <button
            onClick={onCloseMobile}
            className="lg:hidden text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white p-1 rounded-lg"
          >
            <HiX size={20} />
          </button>
        )}
      </div>

      {/* Menu Links */}
      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path === '/admin/theft-detection' && location.pathname.startsWith('/admin/theft-investigation'));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={`flex items-center gap-4 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all duration-200 group ${
                isActive
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-darkbg hover:text-primary-600 dark:hover:text-primary-400'
              }`}
            >
              <motion.div whileHover={{ scale: 1.15 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }}>
                <Icon size={18} className={isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400'} />
              </motion.div>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout & Footer */}
      <div className="p-4 border-t border-gray-100 dark:border-darkborder space-y-2">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-xl font-semibold text-xs text-danger hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-200 group ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <motion.div whileHover={{ scale: 1.15 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }}>
            <MdLogout size={18} className="text-danger" />
          </motion.div>
          {!collapsed && <span>Logout</span>}
        </button>

        {!collapsed && (
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-400 dark:text-gray-600 font-medium">
              Enterprise Console v1.0
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className={`hidden lg:block h-screen fixed top-0 left-0 z-20 ${sidebarWidth} transition-all duration-300`}>
        {sidebarContent}
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-64 h-full z-50 flex flex-col"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminSidebar;
