import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { motion, AnimatePresence } from 'framer-motion';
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
  const { alerts, setAlerts } = useAdmin();
  const [filter, setFilter] = useState('all'); // all, unread, critical

  const handleDelete = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleStatus = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: a.status === 'Resolved' ? 'Unresolved' : 'Resolved' } : a))
    );
  };

  const handleClearAll = () => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      ...swalConfig,
      title: 'Clear All Grid Alarms?',
      text: 'This will erase the current critical warnings registry.',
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

  const filtered = alerts.filter((a) => {
    if (filter === 'unread') return a.status === 'Unresolved';
    if (filter === 'critical') return a.priority === 'Critical';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
            Grid Critical Alarms
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Review meter bypass signals, load warnings, and hardware tamper logs
          </p>
        </div>

        {alerts.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-3 py-2 border border-gray-205 dark:border-darkborder rounded-xl bg-white dark:bg-darkcard text-xs font-bold text-gray-500 hover:text-danger flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <MdDeleteSweep size={16} />
            <span>Clear Alarms</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 dark:border-darkborder text-xs font-bold select-none">
        {['all', 'unread', 'critical'].map((tab) => {
          const count = alerts.filter((a) => {
            if (tab === 'unread') return a.status === 'Unresolved';
            if (tab === 'critical') return a.priority === 'Critical';
            return true;
          }).length;

          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`pb-2.5 px-4 border-b-2 flex items-center gap-1.5 transition-all duration-200 capitalize ${
                filter === tab
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600'
              }`}
            >
              <span>{tab} Alarms</span>
              {count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                  filter === tab ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-darkborder text-gray-500'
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
          {filtered.length > 0 ? (
            filtered.map((alert) => {
              const isResolved = alert.status === 'Resolved';
              return (
                <motion.div
                  layout
                  key={alert.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`bg-white dark:bg-darkcard rounded-2xl p-4 border border-gray-100 dark:border-darkborder shadow-sm flex items-start gap-4 transition-colors duration-300 border-l-4 ${
                    alert.priority === 'Critical' ? 'border-l-danger' : 'border-l-warning'
                  } ${isResolved ? 'opacity-60' : ''}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-xs font-black text-gray-800 dark:text-white leading-tight">
                        {alert.text}
                      </h4>
                      <span className="text-[10px] text-gray-400 font-bold">{alert.time}</span>
                    </div>

                    <div className="mt-3 flex items-center gap-4 text-[10px] font-bold">
                      <button
                        onClick={() => handleToggleStatus(alert.id)}
                        className="text-primary-500 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <MdDoneAll size={14} />
                        {isResolved ? 'Mark Unresolved' : 'Mark Resolved'}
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
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-1">No grid alerts matching current filters</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Alerts;
