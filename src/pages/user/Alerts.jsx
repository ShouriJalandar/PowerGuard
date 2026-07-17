import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { initialAlerts } from '../../data/mockData';
import Swal from 'sweetalert2';
import {
  MdWarning,
  MdFlashOn,
  MdCurrencyRupee,
  MdCheckCircle,
  MdGppBad,
  MdBuild,
  MdSystemUpdate,
  MdDescription,
  MdClose,
  MdDrafts,
  MdDoneAll,
  MdDeleteSweep,
} from 'react-icons/md';

const iconMap = {
  MdWarning,
  MdFlashOn,
  MdCurrencyRupee,
  MdCheckCircle,
  MdGppBad,
  MdBuild,
  MdSystemUpdate,
  MdDescription,
};

const Alerts = () => {
  const [alerts, setAlerts] = useState(() => initialAlerts);
  const [filter, setFilter] = useState('all'); // all, unread, critical, warning, info

  const handleDelete = (id) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      ...swalConfig,
      title: 'Delete Alert?',
      text: 'This alert will be permanently removed from log.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#2563eb',
    }).then((res) => {
      if (res.isConfirmed) {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
      }
    });
  };

  const handleToggleRead = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: !a.read } : a))
    );
  };

  const handleMarkAllRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const handleClearAll = () => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      ...swalConfig,
      title: 'Clear All Alerts?',
      text: 'This will erase the entire alerts registry.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Clear All',
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#2563eb',
    }).then((res) => {
      if (res.isConfirmed) {
        setAlerts([]);
      }
    });
  };

  // Filter logic
  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'unread') return !a.read;
    if (filter === 'critical') return a.type === 'danger';
    if (filter === 'warning') return a.type === 'warning';
    if (filter === 'info') return a.type === 'info';
    return true;
  });

  const getBorderColor = (type) => {
    if (type === 'danger') return 'border-l-4 border-l-danger';
    if (type === 'warning') return 'border-l-4 border-l-warning';
    if (type === 'info') return 'border-l-4 border-l-primary-500';
    return 'border-l-4 border-l-success';
  };

  const getIconColor = (type) => {
    if (type === 'danger') return 'text-danger bg-red-50 dark:bg-red-950/20';
    if (type === 'warning') return 'text-warning bg-amber-50 dark:bg-amber-950/20';
    if (type === 'info') return 'text-primary-500 bg-blue-50 dark:bg-blue-950/20';
    return 'text-success bg-emerald-50 dark:bg-emerald-950/20';
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
            Alerts & System Logs
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            System logs, fluctuations, and AI warning indicators
          </p>
        </div>

        {/* Global actions */}
        {alerts.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleMarkAllRead}
              className="px-3 py-2 border border-gray-200 dark:border-darkborder rounded-xl bg-white dark:bg-darkcard text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-primary-500 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <MdDoneAll size={16} />
              <span>Mark All Read</span>
            </button>
            <button
              onClick={handleClearAll}
              className="px-3 py-2 border border-gray-205 dark:border-darkborder rounded-xl bg-white dark:bg-darkcard text-xs font-bold text-gray-500 hover:text-danger flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <MdDeleteSweep size={16} />
              <span>Clear Logs</span>
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 dark:border-darkborder text-xs font-bold select-none">
        {[
          { id: 'all', label: 'All Logs' },
          { id: 'unread', label: 'Unread' },
          { id: 'critical', label: 'Critical' },
          { id: 'warning', label: 'Warnings' },
          { id: 'info', label: 'Information' },
        ].map((tab) => {
          const count = alerts.filter((a) => {
            if (tab.id === 'unread') return !a.read;
            if (tab.id === 'critical') return a.type === 'danger';
            if (tab.id === 'warning') return a.type === 'warning';
            if (tab.id === 'info') return a.type === 'info';
            return true;
          }).length;

          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`pb-2.5 px-4 border-b-2 flex items-center gap-1.5 transition-all duration-200 ${
                filter === tab.id
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600'
              }`}
            >
              <span>{tab.label}</span>
              {count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                  filter === tab.id ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-darkborder text-gray-500'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => {
              const AlertIcon = iconMap[alert.icon] || MdWarning;
              return (
                <motion.div
                  layout
                  key={alert.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex items-start gap-4 transition-colors duration-300 ${getBorderColor(
                    alert.type
                  )} ${alert.read ? 'opacity-60' : ''}`}
                >
                  <div className={`p-2.5 rounded-xl ${getIconColor(alert.type)}`}>
                    <AlertIcon size={20} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-sm font-black text-gray-800 dark:text-white leading-tight">
                        {alert.title}
                      </h4>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold flex-shrink-0">
                        {alert.time}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed mt-1">
                      {alert.message}
                    </p>

                    {/* Actions */}
                    <div className="mt-3 flex items-center gap-4 text-[10px] font-bold">
                      <button
                        onClick={() => handleToggleRead(alert.id)}
                        className="text-primary-500 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <MdDrafts size={14} />
                        {alert.read ? 'Mark as Unread' : 'Mark as Read'}
                      </button>
                      <button
                        onClick={() => handleDelete(alert.id)}
                        className="text-danger hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <MdClose size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder rounded-2xl p-12 text-center flex flex-col items-center justify-center transition-colors">
              <span className="text-4xl mb-2">🔔</span>
              <h4 className="text-sm font-black text-gray-800 dark:text-white">Clean logs</h4>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-1">No alerts matching the selected filter</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Alerts;
