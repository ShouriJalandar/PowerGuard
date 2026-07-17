import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import {
  MdSearch,
  MdDoneAll,
  MdDeleteSweep,
  MdClose,
  MdDrafts,
  MdMessage,
} from 'react-icons/md';

const Notifications = () => {
  const { notifications, setNotifications } = useAdmin();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const handleDelete = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleToggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      ...swalConfig,
      title: 'Clear All Log Entries?',
      text: 'This will erase the entire notification index.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Clear All',
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#2563eb',
    }).then((res) => {
      if (res.isConfirmed) {
        setNotifications([]);
      }
    });
  };

  // Filter & search
  const filtered = notifications.filter((n) => {
    const matchesSearch = n.text.toLowerCase().includes(search.toLowerCase()) || n.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filter === 'All' || n.category === filter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase flex items-center gap-2">
            Notification Center <MdMessage className="text-primary-500" size={24} />
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Review security notifications, remote cutoff operations, and user updates
          </p>
        </div>

        {notifications.length > 0 && (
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

      {/* Tabs bar */}
      <div className="flex border-b border-gray-100 dark:border-darkborder text-xs font-bold select-none overflow-x-auto">
        {['All', 'Theft', 'Alerts', 'Revenue', 'Consumers', 'Relay Actions'].map((t) => {
          const count = notifications.filter((n) => {
            if (t === 'All') return !n.read;
            return n.category === t && !n.read;
          }).length;

          return (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`pb-2.5 px-4 border-b-2 flex-shrink-0 transition-all duration-200 flex items-center gap-1.5 ${
                filter === t
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600'
              }`}
            >
              <span>{t}</span>
              {count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                  filter === t ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-darkborder text-gray-500'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="bg-white dark:bg-darkcard p-4 rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm transition-colors flex-shrink-0">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search notification texts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500"
          />
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {filtered.length > 0 ? (
            filtered.map((n) => (
              <motion.div
                layout
                key={n.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`bg-white dark:bg-darkcard rounded-2xl p-4 border border-gray-100 dark:border-darkborder shadow-sm flex items-start justify-between gap-4 transition-colors duration-300 ${
                  n.read ? 'opacity-60' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 px-2 py-0.5 rounded border border-primary-100 dark:border-primary-900/30">
                      {n.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold">{n.time}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 font-semibold leading-relaxed mt-2">
                    {n.text}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleToggleRead(n.id)}
                    className="text-gray-400 hover:text-primary-500 p-1 rounded transition-colors cursor-pointer"
                    title={n.read ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    <MdDrafts size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(n.id)}
                    className="text-gray-400 hover:text-danger p-1 rounded transition-colors cursor-pointer"
                    title="Delete Notification"
                  >
                    <MdClose size={16} />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder rounded-2xl p-12 text-center flex flex-col items-center justify-center transition-colors">
              <span className="text-4xl mb-2">✉️</span>
              <h4 className="text-sm font-black text-gray-800 dark:text-white">Clean logs</h4>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-1">No notifications matching filters</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Notifications;
