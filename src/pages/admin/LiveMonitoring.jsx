import { useState, useEffect } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { MdTimeline, MdWifi, MdPowerSettingsNew, MdRssFeed } from 'react-icons/md';

const LiveMonitoring = () => {
  const { consumers } = useAdmin();
  const [logs, setLogs] = useState([]);

  // Generate live event logs
  useEffect(() => {
    const events = [
      'MQTT KeepAlive: packet ping processed from Node MTR-101.',
      'Telemetry Sync: Data payload pushed from MTR-103.',
      'Core Check: Node MTR-104 battery backup level at 98%.',
      'Ping Loss: MTR-105 experienced 2.4% signal jitter.',
      'Voltage Sync: Grid average at Indiranagar holds 230V standard.',
      'Relay Heartbeat: remote switch MTR-106 reports active state.',
    ];

    const generateInitialLogs = () => {
      return Array.from({ length: 10 }, (_, i) => ({
        id: i,
        time: new Date(Date.now() - i * 15000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        text: events[Math.floor(Math.random() * events.length)],
        status: 'OK',
      }));
    };

    setLogs(generateInitialLogs());

    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        text: events[Math.floor(Math.random() * events.length)],
        status: Math.random() > 0.9 ? 'WARN' : 'OK',
      };
      setLogs((prev) => [newLog, ...prev.slice(0, 19)]); // limit to 20 logs
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const totalLoad = consumers.reduce((acc, c) => acc + (c.status === 'Connected' ? c.power : 0), 0);
  const avgVoltage = Math.round(consumers.reduce((acc, c) => acc + (c.status === 'Connected' ? c.voltage : 0), 0) / consumers.filter(c => c.status === 'Connected').length);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Grid Telemetry Monitor
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          IoT packet streams, network signal strength, and load sums
        </p>
      </div>

      {/* Grid summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-darkcard p-4 border border-gray-150 dark:border-darkborder rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Total Load Active</span>
            <span className="text-xl font-black text-blue-500 block mt-1">{totalLoad} W</span>
          </div>
          <div className="p-2 bg-blue-500/10 text-blue-500 rounded-xl"><MdTimeline size={20} /></div>
        </div>

        <div className="bg-white dark:bg-darkcard p-4 border border-gray-150 dark:border-darkborder rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Average Grid Voltage</span>
            <span className="text-xl font-black text-purple-500 block mt-1">{avgVoltage || 0} V</span>
          </div>
          <div className="p-2 bg-purple-500/10 text-purple-500 rounded-xl"><MdPowerSettingsNew size={20} /></div>
        </div>

        <div className="bg-white dark:bg-darkcard p-4 border border-gray-150 dark:border-darkborder rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Network KeepAlive</span>
            <span className="text-xl font-black text-emerald-500 block mt-1">99.8%</span>
          </div>
          <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl"><MdWifi size={20} /></div>
        </div>

        <div className="bg-white dark:bg-darkcard p-4 border border-gray-150 dark:border-darkborder rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Packet Loss (24h)</span>
            <span className="text-xl font-black text-gray-500 block mt-1">0.14%</span>
          </div>
          <div className="p-2 bg-gray-500/10 text-gray-500 rounded-xl"><MdRssFeed size={20} /></div>
        </div>
      </div>

      {/* Log Console table */}
      <div className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm overflow-hidden transition-colors flex flex-col h-[400px]">
        <div className="p-4 border-b border-gray-50 dark:border-darkborder/50 flex items-center justify-between flex-shrink-0">
          <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-success animate-ping" />
            Live System Event Console
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-[10px] bg-gray-900 text-emerald-400 custom-scrollbar select-all">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-4 border-b border-gray-800/40 pb-1.5 last:border-b-0 leading-normal">
              <span className="text-gray-500 flex-shrink-0">[{log.time}]</span>
              <span className={log.status === 'WARN' ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                {log.status === 'WARN' ? '[WARNING]' : '[INFO]'} {log.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveMonitoring;
