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
import { weeklyComparison } from '../../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const WeeklyComparison = () => {
  const chartData = {
    labels: weeklyComparison.labels,
    datasets: [
      {
        label: 'This Week',
        data: weeklyComparison.thisWeek,
        backgroundColor: '#2563eb',
        borderRadius: 4,
        barPercentage: 0.8,
        categoryPercentage: 0.8,
      },
      {
        label: 'Last Week',
        data: weeklyComparison.lastWeek,
        backgroundColor: '#94a3b8',
        borderRadius: 4,
        barPercentage: 0.8,
        categoryPercentage: 0.8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94a3b8',
          font: { size: 9, weight: 'bold' },
          boxWidth: 8,
          boxHeight: 8,
        },
      },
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
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[200px]">
      <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase mb-2 border-b border-gray-50 dark:border-darkborder/50 pb-2">
        Weekly Comparison
      </h3>

      <div className="flex-1 min-h-[100px] relative">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default WeeklyComparison;
