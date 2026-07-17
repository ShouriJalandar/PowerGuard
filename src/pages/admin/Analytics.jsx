import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { MdTrendingUp, MdElectricBolt } from 'react-icons/md';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

const Analytics = () => {
  // Consumer Growth Chart
  const consumerGrowth = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Meters Online',
        data: [120, 150, 180, 220, 260, 310, 345],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16,185,129,0.05)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Peak Electricity Demand Chart
  const peakDemand = {
    labels: ['12AM', '4AM', '8AM', '12PM', '4PM', '8PM', '12PM'],
    datasets: [
      {
        label: 'Grid Demand (MWh)',
        data: [15, 12, 35, 48, 52, 60, 22],
        backgroundColor: '#2563eb',
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Grid Analytics Console
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Detailed metrics, historical profiles, and revenue forecasting
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth line chart */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[300px] relative transition-colors">
          <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2 flex items-center gap-1.5">
            <MdTrendingUp /> Consumer Growth Trend
          </h4>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Line data={consumerGrowth} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Load Bar chart */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[300px] relative transition-colors">
          <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2 flex items-center gap-1.5">
            <MdElectricBolt /> Peak Grid Demand Profile
          </h4>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Bar data={peakDemand} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
