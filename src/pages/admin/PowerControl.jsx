import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import Swal from 'sweetalert2';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MdPowerOff,
  MdPower,
  MdSearch,
  MdInfoOutline,
  MdWarning,
  MdHistory,
} from 'react-icons/md';

const PowerControl = () => {
  const { consumers, disconnectPower, reconnectPower, notifications } = useAdmin();
  const [selectedId, setSelectedId] = useState(consumers[0]?.id || '');
  const [search, setSearch] = useState('');

  const activeConsumer = consumers.find((c) => c.id === selectedId) || consumers[0];

  const handleTogglePower = (isConnected) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      title: isConnected ? 'Confirm Power Disconnection' : 'Confirm Power Reconnection',
      text: isConnected
        ? `You are about to remotely disconnect the electricity supply for ${activeConsumer.name} (${activeConsumer.id}) due to suspected electricity theft.`
        : `You are about to remotely reconnect the electricity supply for ${activeConsumer.name} (${activeConsumer.id}).`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: isConnected ? 'Disconnect' : 'Reconnect',
      cancelButtonText: 'Cancel',
      confirmButtonColor: isConnected ? '#EF4444' : '#22c55e',
      cancelButtonColor: '#2563EB',
    }).then((result) => {
      if (result.isConfirmed) {
        let timerInterval;
        Swal.fire({
          title: isConnected ? 'Sending command to relay...' : 'Sending power pulse...',
          html: 'Transmitting payload packet to remote NodeMCU module in <b></b>ms.',
          timer: 2000,
          timerProgressBar: true,
          didOpen: () => {
            Swal.showLoading();
            const b = Swal.getHtmlContainer().querySelector('b');
            timerInterval = setInterval(() => {
              b.textContent = Swal.getTimerLeft();
            }, 100);
          },
          willClose: () => {
            clearInterval(timerInterval);
          },
        }).then(() => {
          if (isConnected) {
            disconnectPower(activeConsumer.id);
            Swal.fire({
              ...swalConfig,
              icon: 'success',
              title: 'Electricity Successfully Disconnected',
              text: `Relay OFF instruction confirmed by meter ${activeConsumer.meter}.`,
              confirmButtonColor: '#22c55e',
            });
          } else {
            reconnectPower(activeConsumer.id);
            Swal.fire({
              ...swalConfig,
              icon: 'success',
              title: 'Electricity Reconnected',
              text: `Relay ON instruction confirmed by meter ${activeConsumer.meter}.`,
              confirmButtonColor: '#22c55e',
            });
          }
        });
      }
    });
  };

  // Filter list
  const filteredList = consumers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase())
  );

  const isConnected = activeConsumer?.status === 'Connected';

  // Relay actions history
  const relayLogs = notifications.filter((n) => n.category === 'Relay Actions');

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Grid Power Switching
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Operate remote IoT relays and bypass switches for individual meters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Consumer Selection list */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex flex-col h-[400px] transition-colors duration-300">
          <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-3">
            Select Consumer Node
          </h3>

          <div className="relative mb-3 flex-shrink-0">
            <input
              type="text"
              placeholder="Search by ID, name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500"
            />
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>

          <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {filteredList.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-semibold border transition-all ${
                  selectedId === c.id
                    ? 'bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-500/20'
                    : 'bg-white dark:bg-darkcard border-gray-100 dark:border-darkborder hover:bg-gray-50 dark:hover:bg-darkbg text-gray-700 dark:text-gray-300'
                }`}
              >
                <div>
                  <p className="font-bold truncate max-w-[120px]">{c.name}</p>
                  <span className={`text-[9px] font-bold ${selectedId === c.id ? 'text-blue-100' : 'text-gray-400'}`}>
                    ID: {c.id}
                  </span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  c.status === 'Connected' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                }`}>
                  {c.status}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Remote Switches Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-darkcard rounded-2xl p-6 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-6 pb-2 border-b border-gray-50 dark:border-darkborder/50">
              Relay Remote Switch
            </h3>

            {activeConsumer ? (
              <div className="space-y-6">
                {/* Details layout */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Consumer Name</span>
                    <span className="text-gray-800 dark:text-white block mt-1">{activeConsumer.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Meter serial</span>
                    <span className="text-gray-800 dark:text-white block mt-1 font-mono">{activeConsumer.meter}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Theft Risk Level</span>
                    <span className={`inline-block mt-1 font-bold ${
                      activeConsumer.risk === 'High' ? 'text-danger' : activeConsumer.risk === 'Medium' ? 'text-warning' : 'text-success'
                    }`}>{activeConsumer.risk}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Active load</span>
                    <span className="text-gray-800 dark:text-white block mt-1">{activeConsumer.power} W</span>
                  </div>
                </div>

                {/* Status card */}
                <div className="p-6 bg-gray-50 dark:bg-darkbg border border-gray-100 dark:border-darkborder/50 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
                      Hardware Connection State
                    </span>
                    <span className={`text-xl font-black mt-2 block ${isConnected ? 'text-success' : 'text-danger'}`}>
                      {isConnected ? '🟢 POWER CONNECTED' : '🔴 POWER DISCONNECTED'}
                    </span>
                  </div>

                  <div className="text-center sm:text-right">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
                      Relay Status
                    </span>
                    <span className={`text-2xl font-mono font-black mt-1 block ${isConnected ? 'text-success animate-pulse' : 'text-danger'}`}>
                      {isConnected ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>

                {/* Big Switch Button */}
                <div className="flex justify-center pt-4">
                  {isConnected ? (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTogglePower(true)}
                      className="px-8 py-4 bg-danger hover:bg-red-600 text-white rounded-2xl font-black text-sm uppercase flex items-center gap-2 shadow-lg shadow-danger/25 cursor-pointer"
                    >
                      <MdPowerOff size={20} />
                      Disconnect Electricity
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTogglePower(false)}
                      className="px-8 py-4 bg-success hover:bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase flex items-center gap-2 shadow-lg shadow-success/25 cursor-pointer"
                    >
                      <MdPower size={20} />
                      Reconnect Electricity
                    </motion.button>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs text-gray-400 font-bold text-center">Please select a consumer first</p>
            )}
          </div>

          {/* Educational notice panel */}
          <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-warning/30 rounded-2xl flex gap-3 text-xs text-warning">
            <MdInfoOutline className="flex-shrink-0 mt-0.5" size={18} />
            <div>
              <h5 className="font-black uppercase tracking-wider mb-1">Educational Demonstration Notice</h5>
              <p className="font-semibold leading-relaxed text-amber-800 dark:text-amber-400">
                This administration interface operates simulated remote relay commands for final year demonstration purposes. No actual grid connection is active. In production versions, relay cut commands connect directly via MQTT/HTTP bridges to active ESP32, Relay modules, and PZEM-004T monitors.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Relay Logs Panel */}
      <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
        <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
          <MdHistory size={16} />
          <span>Relay Switch Activity Log</span>
        </h4>

        <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
          {relayLogs.length > 0 ? (
            relayLogs.map((log) => (
              <div key={log.id} className="p-3 bg-gray-50 dark:bg-darkbg/50 border border-gray-200/50 rounded-xl flex items-center justify-between text-xs font-semibold text-gray-600 dark:text-gray-400">
                <span className="text-gray-700 dark:text-gray-300 font-medium">{log.text}</span>
                <span className="text-[10px] text-gray-400">{log.time}</span>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-400 text-center font-bold py-4">No relay switches recorded in this session</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PowerControl;
