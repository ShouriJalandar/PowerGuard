import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { consumptionData } from '../../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ConsumptionBarChart = () => {
  const [filter, setFilter] = useState('today');

  const activeData = consumptionData[filter];

  const chartData = {
    labels: activeData.labels,
    datasets: [
      {
        label: 'Energy (kWh)',
        data: activeData.data,
        backgroundColor: 'rgba(37, 99, 235, 0.85)',
        hoverBackgroundColor: '#2563eb',
        borderRadius: 6,
        borderSkipped: false,
        barPercentage: 0.6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 8,
        borderRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { size: 9 } },
      },
      y: {
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#94a3b8', font: { size: 9 } },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[320px] lg:h-[350px]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
            Today's Consumption
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
            Historical consumption tracking
          </p>
        </div>

        {/* Dropdown Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-darkborder rounded-xl px-3 py-1.5 focus:outline-none focus:border-primary-500 transition-colors"
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      <div className="flex-1 min-h-[180px] relative">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default ConsumptionBarChart;
