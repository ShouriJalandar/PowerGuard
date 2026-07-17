import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { dashboardCards, peakUsage, monthlyTarget } from '../data/mockData';
import StatCard from '../components/dashboard/StatCard';
import LiveChart from '../components/dashboard/LiveChart';
import ConsumptionBarChart from '../components/dashboard/ConsumptionBarChart';
import ConsumptionPieChart from '../components/dashboard/ConsumptionPieChart';
import RecentAlerts from '../components/dashboard/RecentAlerts';
import BillPredictionCard from '../components/dashboard/BillPredictionCard';
import AIInsightsCard from '../components/dashboard/AIInsightsCard';
import QuickActions from '../components/dashboard/QuickActions';
import ProgressCircle from '../components/dashboard/ProgressCircle';
import WeeklyComparison from '../components/dashboard/WeeklyComparison';
import { MdTrendingUp, MdFlashOn } from 'react-icons/md';

const UserDashboard = () => {
  const { currentUser } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
            Dashboard Overview
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Monitor and manage your domestic electricity load and alerts
          </p>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {dashboardCards.map((card, idx) => (
          <StatCard
            key={card.id}
            label={card.label}
            value={card.value}
            unit={card.unit}
            icon={card.icon}
            color={card.color}
            trend={card.trend}
            trendUp={card.trendUp}
            delay={idx * 0.05}
          />
        ))}
      </div>

      {/* Row 2: Live Stream + Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LiveChart />
        </div>
        <div>
          <RecentAlerts />
        </div>
      </div>

      {/* Row 3: Today's Consumption + Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConsumptionBarChart />
        <ConsumptionPieChart />
      </div>

      {/* Row 4: Predictions, Insights, Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BillPredictionCard />
        <AIInsightsCard />
        <QuickActions />
      </div>

      {/* Row 5: Peak Usage, Weekly Comparison, Monthly Target */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Peak Usage Card */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col justify-between h-[200px]"
        >
          <div className="flex items-center justify-between border-b border-gray-50 dark:border-darkborder/50 pb-2">
            <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase">
              Peak Usage Time
            </h3>
            <span className="text-[10px] bg-red-50 dark:bg-red-950/20 text-danger px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5">
              <MdFlashOn /> High Load
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              Peak Window
            </span>
            <span className="text-xl font-black text-gray-800 dark:text-white mt-1 block">
              {peakUsage.time}
            </span>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-2">
              Max Peak Demand: <span className="text-danger font-black">{peakUsage.value} W</span>
            </span>
          </div>

          <p className="text-[9px] text-gray-400 dark:text-gray-600 font-semibold italic">
            Heavy machinery operation recorded during this interval
          </p>
        </motion.div>

        {/* Weekly Comparison Chart */}
        <WeeklyComparison />

        {/* Monthly Target Progress Circle */}
        <ProgressCircle
          value={monthlyTarget.consumed}
          max={monthlyTarget.target}
          label="Consumption Limit"
          unit={monthlyTarget.unit}
        />
      </div>
    </motion.div>
  );
};

export default UserDashboard;
