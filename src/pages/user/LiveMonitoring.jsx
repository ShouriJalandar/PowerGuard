import { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { generateLiveData, getNewLivePoint, deviceStatus } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { MdTimeline, MdWifi, MdPower, MdSignalCellularAlt } from 'react-icons/md';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const LiveMonitoring = () => {
  const [liveData, setLiveData] = useState(() => generateLiveData());
  const [currentVal, setCurrentVal] = useState({ voltage: 229, current: 3.7, power: 850 });
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPoint = getNewLivePoint();
      setCurrentVal(newPoint);
      setPulse(true);
      setTimeout(() => setPulse(false), 200);

      setLiveData((prev) => {
        const updateSeries = (series, newVal) => {
          const next = [...series, { time: newPoint.time, value: newVal }];
          if (next.length > 30) next.shift(); // keep 30 points
          return next;
        };

        return {
          voltage: updateSeries(prev.voltage, newPoint.voltage),
          current: updateSeries(prev.current, newPoint.current),
          power:   updateSeries(prev.power, newPoint.power),
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getChartConfig = (tab, borderColor, bgGrad) => {
    const labels = liveData[tab].map((d) => d.time);
    const values = liveData[tab].map((d) => d.value);

    return {
      labels,
      datasets: [
        {
          label: tab.toUpperCase(),
          data: values,
          borderColor,
          backgroundColor: bgGrad,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          tension: 0.4,
          fill: true,
        },
      ],
    };
  };

  const chartOptions = (label) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { maxTicksLimit: 8, color: '#94a3b8', font: { size: 9 } },
      },
      y: {
        title: { display: true, text: label, color: '#94a3b8', font: { size: 10, weight: 'bold' } },
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#94a3b8', font: { size: 9 } },
      },
    },
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Live Telemetry Stream
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Live IoT transmission logging (voltage, current, and active power)
        </p>
      </div>

      {/* Reading Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Voltage Card */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex items-center justify-between transition-colors duration-300">
          <div>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
              AC Voltage
            </span>
            <span className={`text-2xl font-black transition-transform duration-300 inline-block tabular-nums text-purple-500 mt-1 ${pulse ? 'scale-105' : ''}`}>
              {currentVal.voltage} V
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
            <MdPower size={22} />
          </div>
        </div>

        {/* Current Card */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex items-center justify-between transition-colors duration-300">
          <div>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
              Load Current
            </span>
            <span className={`text-2xl font-black transition-transform duration-300 inline-block tabular-nums text-emerald-500 mt-1 ${pulse ? 'scale-105' : ''}`}>
              {currentVal.current} A
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <MdTimeline size={22} />
          </div>
        </div>

        {/* Active Power Card */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex items-center justify-between transition-colors duration-300">
          <div>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
              Active Load
            </span>
            <span className={`text-2xl font-black transition-transform duration-300 inline-block tabular-nums text-blue-500 mt-1 ${pulse ? 'scale-105' : ''}`}>
              {currentVal.power} W
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
            <MdWifi size={22} />
          </div>
        </div>
      </div>

      {/* Large stacked charts */}
      <div className="grid grid-cols-1 gap-6">
        {/* Power Graph */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[260px] relative transition-colors duration-300">
          <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2">
            Active Power load (W)
          </h4>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Line
              data={getChartConfig('power', '#3b82f6', 'rgba(59, 130, 246, 0.05)')}
              options={chartOptions('Active Power (Watts)')}
            />
          </div>
        </div>

        {/* Voltage/Current Double Graphs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[240px] relative transition-colors duration-300">
            <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2">
              RMS Voltage (V)
            </h4>
            <div className="absolute inset-x-5 bottom-5 top-12">
              <Line
                data={getChartConfig('voltage', '#a78bfa', 'rgba(167, 139, 250, 0.05)')}
                options={chartOptions('Voltage (RMS)')}
              />
            </div>
          </div>

          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[240px] relative transition-colors duration-300">
            <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2">
              Load Current (A)
            </h4>
            <div className="absolute inset-x-5 bottom-5 top-12">
              <Line
                data={getChartConfig('current', '#10b981', 'rgba(16, 185, 129, 0.05)')}
                options={chartOptions('Current (Amps)')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Device Status logs */}
      <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
        <h4 className="font-black text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50">
          Smart Meter Hardware Nodes
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {deviceStatus.map((dev) => (
            <div key={dev.id} className="p-4 bg-gray-50 dark:bg-darkbg/50 border border-gray-100 dark:border-darkborder/50 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-800 dark:text-white">{dev.name}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-success font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping" />
                    {dev.status}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Model: {dev.model}</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Firmware: {dev.firmware}</p>
              </div>

              <div className="mt-4 pt-2 border-t border-gray-200/50 dark:border-darkborder/50 flex items-center justify-between text-[10px] font-bold text-gray-500">
                <span className="flex items-center gap-1 text-gray-400"><MdSignalCellularAlt /> {dev.signal}% RSSI</span>
                <span className="text-gray-400">{dev.lastSync}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveMonitoring;
