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
import { billPrediction } from '../../data/mockData';
import { MdTrendingUp, MdLightbulbOutline, MdLocalOffer, MdCalendarMonth } from 'react-icons/md';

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

const ApplianceProgress = ({ name, pct, val, color }) => (
  <div className="space-y-1.5 text-xs font-semibold">
    <div className="flex justify-between">
      <span className="text-gray-700 dark:text-gray-300">{name}</span>
      <span className="text-gray-400">{pct}% ({val} kWh)</span>
    </div>
    <div className="w-full bg-gray-100 dark:bg-darkborder rounded-full h-2">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);

const BillPrediction = () => {
  const chartData = {
    labels: billPrediction.months,
    datasets: [
      {
        label: 'Bill (₹)',
        data: billPrediction.trend,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.05)',
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 6,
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
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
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
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Bill Prediction & AI Analysis
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Detailed cost forecasting based on seasonal habits and slab structures
        </p>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Comparison Header */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex flex-col justify-between transition-colors duration-300 md:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-50 dark:border-darkborder/50 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Estimated Billing Window</span>
            <span className="text-[10px] bg-amber-50 dark:bg-amber-950/20 text-warning px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
              <MdTrendingUp /> AI Projection
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-4">
            <div>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
                Current month billing
              </span>
              <span className="text-3xl font-black text-gray-800 dark:text-white mt-1 block">
                ₹{billPrediction.currentBill}
              </span>
            </div>
            <div className="hidden sm:block text-2xl text-gray-300">➜</div>
            <div>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
                Predicted next month
              </span>
              <span className="text-3xl font-black text-amber-500 mt-1 block">
                ₹{billPrediction.predictedBill}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">
                Expected Change
              </span>
              <span className="text-lg font-black text-danger mt-1 block">
                + {billPrediction.percentChange}%
              </span>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 font-medium">
            Tariff computed based on Karnataka BESCOM domestic LT-2a slab guidelines.
          </p>
        </div>

        {/* Action card */}
        <div className="bg-gradient-primary rounded-2xl p-5 text-white shadow-lg flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <MdLightbulbOutline size={20} />
            <span className="text-xs font-bold uppercase tracking-wider">AI Saving Tip</span>
          </div>
          <div>
            <p className="text-sm font-bold leading-snug">
              "Reduce AC active cooling hours between 6 PM and 10 PM to prevent slipping into high-tariff slab rates."
            </p>
            <span className="text-[10px] text-blue-200 mt-2 block font-semibold">Estimated Monthly Savings: ~₹300</span>
          </div>
          <span className="text-[9px] text-blue-200 font-medium tracking-wide uppercase">PowerGuard AI Assistant</span>
        </div>
      </div>

      {/* Main Analysis Chart + Appliances breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Graph */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[320px] relative transition-colors duration-300">
          <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2">
            Monthly Billing Trend & Projection
          </h4>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Line data={chartData} options={options} />
          </div>
        </div>

        {/* Appliance Breakdown */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex flex-col justify-between transition-colors duration-300">
          <div>
            <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight pb-2 border-b border-gray-50 dark:border-darkborder/50">
              Consumption by Load Type
            </h4>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-1">Based on telemetry signature matching</p>
          </div>
          <div className="space-y-4 py-4">
            <ApplianceProgress name="Air Conditioner / Heating" pct={35} val={92} color="bg-blue-500" />
            <ApplianceProgress name="Refrigerator & Cold Storage" pct={25} val={66} color="bg-emerald-500" />
            <ApplianceProgress name="Kitchen Appliances (Microwave, Oven)" pct={20} val={53} color="bg-amber-500" />
            <ApplianceProgress name="Lighting & Home Electronics" pct={20} val={53} color="bg-purple-500" />
          </div>
          <span className="text-[9px] text-gray-400 dark:text-gray-600 font-semibold italic text-center">
            Appliance categorization estimated via power signatures
          </span>
        </div>
      </div>

      {/* Tariff slabs information */}
      <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
        <h4 className="font-black text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50">
          BESCOM LT-2a Tariff Structure (Domestic)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-darkbg/50 border border-gray-100 dark:border-darkborder/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2 text-primary-500">
              <MdLocalOffer size={16} />
              <span className="text-xs font-bold">Slab 1 (0 - 50 Units)</span>
            </div>
            <p className="text-sm font-black text-gray-900 dark:text-white">₹4.15 <span className="text-xs font-bold text-gray-400">/ Unit</span></p>
            <p className="text-[10px] text-gray-400 mt-1">Base rate for low-demand lifeline consumption.</p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-darkbg/50 border border-gray-100 dark:border-darkborder/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2 text-warning">
              <MdLocalOffer size={16} />
              <span className="text-xs font-bold">Slab 2 (51 - 100 Units)</span>
            </div>
            <p className="text-sm font-black text-gray-900 dark:text-white">₹5.60 <span className="text-xs font-bold text-gray-400">/ Unit</span></p>
            <p className="text-[10px] text-gray-400 mt-1">Standard rate for moderate home appliance usage.</p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-darkbg/50 border border-gray-100 dark:border-darkborder/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2 text-danger">
              <MdLocalOffer size={16} />
              <span className="text-xs font-bold">Slab 3 (&gt; 100 Units)</span>
            </div>
            <p className="text-sm font-black text-gray-900 dark:text-white">₹7.15 <span className="text-xs font-bold text-gray-400">/ Unit</span></p>
            <p className="text-[10px] text-gray-400 mt-1">High-demand pricing for high load consumption.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillPrediction;
