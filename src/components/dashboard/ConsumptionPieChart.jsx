import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { consumptionByTime } from '../../data/mockData';

ChartJS.register(ArcElement, Tooltip, Legend);

const ConsumptionPieChart = () => {
  const chartData = {
    labels: consumptionByTime.labels,
    datasets: [
      {
        data: consumptionByTime.data,
        backgroundColor: consumptionByTime.colors,
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 8,
        borderRadius: 8,
        callbacks: {
          label: (context) => ` ${context.label}: ${context.raw}%`,
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[320px] lg:h-[350px]">
      <div>
        <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
          Consumption Overview
        </h3>
        <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
          Usage distribution by time of day
        </p>
      </div>

      {/* Doughnut Chart container */}
      <div className="flex-1 relative mt-4 min-h-[160px] flex items-center justify-center">
        <div className="w-full h-full absolute inset-0">
          <Doughnut data={chartData} options={options} />
        </div>
        {/* Center Text */}
        <div className="text-center z-10 pointer-events-none">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
            Peak Era
          </span>
          <span className="text-xl font-black text-gray-800 dark:text-white mt-1 block">
            Afternoon
          </span>
          <span className="text-[10px] text-primary-500 font-bold block mt-0.5">
            35% Share
          </span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] font-bold text-gray-500 dark:text-gray-400">
        {consumptionByTime.labels.map((label, idx) => (
          <div key={label} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: consumptionByTime.colors[idx] }}
            />
            <span className="truncate">{label.split(' ')[0]} ({consumptionByTime.data[idx]}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConsumptionPieChart;
