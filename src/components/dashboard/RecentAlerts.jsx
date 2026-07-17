import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { initialAlerts } from '../../data/mockData';
import { Link } from 'react-router-dom';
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

const RecentAlerts = () => {
  const [alerts, setAlerts] = useState(() => initialAlerts);
  const [filter, setFilter] = useState('all'); // all, unread, critical
  const [expandedId, setExpandedId] = useState(null);

  const handleDelete = (e, id) => {
    e.stopPropagation();
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleRead = (e, id) => {
    e.stopPropagation();
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: !a.read } : a))
    );
  };

  // Filter logic
  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'unread') return !a.read;
    if (filter === 'critical') return a.type === 'danger';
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
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[320px] lg:h-[350px]">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
            Recent Alerts
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
            System logs and critical warnings
          </p>
        </div>
        <Link to="/user/alerts" className="text-[10px] font-bold text-primary-500 hover:underline">
          View All
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex border-b border-gray-100 dark:border-darkborder mb-3 text-xs">
        {['all', 'unread', 'critical'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`pb-2 px-3 font-bold border-b-2 capitalize transition-all duration-200 ${
              filter === tab
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        <AnimatePresence initial={false}>
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => {
              const AlertIcon = iconMap[alert.icon] || MdWarning;
              const isExpanded = expandedId === alert.id;

              return (
                <motion.div
                  layout
                  key={alert.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setExpandedId(isExpanded ? null : alert.id)}
                  className={`p-3 bg-gray-50 dark:bg-darkbg/50 hover:bg-gray-100/70 dark:hover:bg-darkbg rounded-xl flex flex-col gap-1 transition-all duration-200 cursor-pointer ${getBorderColor(
                    alert.type
                  )} ${alert.read ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`p-1.5 rounded-lg ${getIconColor(alert.type)}`}>
                        <AlertIcon size={16} />
                      </div>
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">
                        {alert.title}
                      </span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 md:opacity-100">
                      <button
                        onClick={(e) => handleToggleRead(e, alert.id)}
                        className="text-gray-400 hover:text-primary-500 p-0.5 rounded transition-colors"
                        title={alert.read ? 'Mark as Unread' : 'Mark as Read'}
                      >
                        <MdDrafts size={14} />
                      </button>
                      <button
                        onClick={(e) => handleDelete(e, alert.id)}
                        className="text-gray-400 hover:text-danger p-0.5 rounded transition-colors"
                        title="Delete Alert"
                      >
                        <MdClose size={14} />
                      </button>
                    </div>
                  </div>

                  <p className={`text-[10px] text-gray-500 dark:text-gray-400 font-medium ${isExpanded ? '' : 'truncate'}`}>
                    {alert.message}
                  </p>

                  <span className="text-[9px] text-gray-400 dark:text-gray-600 font-semibold self-end">
                    {alert.time}
                  </span>
                </motion.div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-4">
              <span className="text-2xl mb-1">🔔</span>
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500">No alerts found</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RecentAlerts;
