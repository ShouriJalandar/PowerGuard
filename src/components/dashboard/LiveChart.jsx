import { useState, useEffect, useRef } from 'react';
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
import { generateLiveData, getNewLivePoint } from '../../data/mockData';
import { motion } from 'framer-motion';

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

const LiveChart = () => {
  const [liveData, setLiveData] = useState(() => generateLiveData());
  const [activeTab, setActiveTab] = useState('power'); // power, voltage, current
  const [currentVal, setCurrentVal] = useState({ voltage: 229, current: 3.7, power: 850 });
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPoint = getNewLivePoint();
      
      setCurrentVal(newPoint);
      setPulse(true);
      setTimeout(() => setPulse(false), 300);

      setLiveData((prev) => {
        const updateSeries = (series, newVal) => {
          const next = [...series, { time: newPoint.time, value: newVal }];
          if (next.length > 20) next.shift();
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

  const getChartConfig = () => {
    const labels = liveData[activeTab].map((d) => d.time);
    const values = liveData[activeTab].map((d) => d.value);

    let label = 'Power (W)';
    let borderColor = '#3b82f6';
    let backgroundColor = 'rgba(59, 130, 246, 0.1)';

    if (activeTab === 'voltage') {
      label = 'Voltage (V)';
      borderColor = '#a78bfa';
      backgroundColor = 'rgba(167, 139, 250, 0.1)';
    } else if (activeTab === 'current') {
      label = 'Current (A)';
      borderColor = '#10b981';
      backgroundColor = 'rgba(16, 185, 129, 0.1)';
    }

    return {
      labels,
      datasets: [
        {
          label,
          data: values,
          borderColor,
          backgroundColor,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          tension: 0.4,
          fill: true,
        },
      ],
    };
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 8,
        borderRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { maxTicksLimit: 6, color: '#94a3b8', font: { size: 9 } },
      },
      y: {
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#94a3b8', font: { size: 9 } },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[320px] lg:h-[350px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
            Live Monitoring
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
            Real-time IoT smart meter stream (2s interval)
          </p>
        </div>

        {/* Tab switch buttons */}
        <div className="flex bg-gray-50 dark:bg-darkbg p-1 rounded-xl border border-gray-100 dark:border-darkborder/50">
          {['power', 'voltage', 'current'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-white dark:bg-darkcard text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        {/* Chart (3/4 width) */}
        <div className="md:col-span-3 h-full min-h-[160px] relative">
          <Line data={getChartConfig()} options={options} />
        </div>

        {/* Readings (1/4 width) */}
        <div className="flex flex-row md:flex-col justify-around gap-2 p-3 bg-gray-50 dark:bg-darkbg rounded-xl border border-gray-100 dark:border-darkborder/50">
          <div className="text-center">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
              Voltage
            </span>
            <span
              className={`text-sm md:text-lg font-black transition-transform duration-300 inline-block tabular-nums text-purple-500 ${
                pulse && activeTab === 'voltage' ? 'scale-110' : ''
              }`}
            >
              {currentVal.voltage} V
            </span>
          </div>
          <div className="text-center border-l md:border-l-0 md:border-t border-gray-200 dark:border-darkborder/50 pt-0 md:pt-2">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
              Current
            </span>
            <span
              className={`text-sm md:text-lg font-black transition-transform duration-300 inline-block tabular-nums text-emerald-500 ${
                pulse && activeTab === 'current' ? 'scale-110' : ''
              }`}
            >
              {currentVal.current} A
            </span>
          </div>
          <div className="text-center border-l md:border-l-0 md:border-t border-gray-200 dark:border-darkborder/50 pt-0 md:pt-2">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
              Power
            </span>
            <span
              className={`text-sm md:text-lg font-black transition-transform duration-300 inline-block tabular-nums text-blue-500 ${
                pulse && activeTab === 'power' ? 'scale-110' : ''
              }`}
            >
              {currentVal.power} W
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveChart;
