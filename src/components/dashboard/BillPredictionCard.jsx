import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js';
import { billPrediction } from '../../data/mockData';
import { MdTrendingUp } from 'react-icons/md';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

const BillPredictionCard = () => {
  const chartData = {
    labels: billPrediction.months,
    datasets: [
      {
        data: billPrediction.trend,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.05)',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[200px]">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
          Bill Prediction
        </h3>
        <span className="text-[10px] bg-amber-50 dark:bg-amber-950/20 text-warning px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
          <MdTrendingUp /> AI Projection
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
            Current Bill
          </span>
          <span className="text-xl font-black text-gray-800 dark:text-white mt-1 block">
            ₹{billPrediction.currentBill}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
            AI Next Month
          </span>
          <span className="text-xl font-black text-amber-500 mt-1 block">
            ₹{billPrediction.predictedBill}
          </span>
        </div>
      </div>

      {/* Sparkline & Trend Alert */}
      <div className="flex-1 min-h-[40px] relative">
        <Line data={chartData} options={options} />
      </div>

      <div className="text-[10px] font-bold text-danger flex items-center gap-1 mt-2">
        ▲ {billPrediction.percentChange}% Expected increase due to seasonal AC usage
      </div>
    </div>
  );
};

export default BillPredictionCard;
