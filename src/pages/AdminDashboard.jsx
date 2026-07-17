import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAdmin } from '../contexts/AdminContext';
import StatCard from '../components/dashboard/StatCard';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import Swal from 'sweetalert2';
import {
  MdPeople,
  MdWifi,
  MdWifiOff,
  MdWarning,
  MdCurrencyRupee,
  MdSecurity,
  MdArrowUpward,
  MdArrowDownward,
  MdPowerOff,
  MdPlayArrow,
  MdSearch,
} from 'react-icons/md';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdminDashboard = () => {
  const { consumers, alerts, stats, disconnectPower, reconnectPower } = useAdmin();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [energyFilter, setEnergyFilter] = useState('daily');
  const rowsPerPage = 5;

  const handleAction = (action, consumer) => {
    if (action === 'view') {
      navigate('/admin/consumers', { state: { highlightId: consumer.id } });
    } else if (action === 'inspect') {
      navigate(`/admin/theft-investigation`, { state: { consumerId: consumer.id } });
    } else if (action === 'disconnect') {
      const isConnected = consumer.status === 'Connected';
      Swal.fire({
        title: isConnected ? 'Confirm Power Disconnection' : 'Confirm Power Reconnection',
        text: isConnected
          ? `You are about to disconnect the electricity supply for ${consumer.name} (${consumer.id}) due to suspected theft.`
          : `You are about to reconnect the electricity supply for ${consumer.name} (${consumer.id}).`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: isConnected ? 'Disconnect' : 'Reconnect',
        cancelButtonText: 'Cancel',
        confirmButtonColor: isConnected ? '#EF4444' : '#22c55e',
        cancelButtonColor: '#2563EB',
        background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
        color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
      }).then((res) => {
        if (res.isConfirmed) {
          let timerInterval;
          Swal.fire({
            title: isConnected ? 'Sending command to relay...' : 'Sending power pulse...',
            html: 'Communicating with hardware terminal in <b></b>ms.',
            timer: 2000,
            timerProgressBar: true,
            didOpen: () => {
              Swal.showLoading();
              const b = Swal.getHtmlContainer().querySelector('b');
              timerInterval = setInterval(() => {
                b.textContent = Swal.getTimerLeft();
              }, 100);
            },
            willClose: () => {
              clearInterval(timerInterval);
            },
          }).then(() => {
            if (isConnected) {
              disconnectPower(consumer.id);
              Swal.fire({
                icon: 'success',
                title: 'Electricity Successfully Disconnected',
                text: `Remote Switch OFF command received by ${consumer.meter}.`,
                confirmButtonColor: '#22c55e',
              });
            } else {
              reconnectPower(consumer.id);
              Swal.fire({
                icon: 'success',
                title: 'Electricity Reconnected',
                text: `Remote Switch ON command received by ${consumer.meter}.`,
                confirmButtonColor: '#22c55e',
              });
            }
          });
        }
      });
    }
  };

  // Sort & search logic
  const filtered = consumers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.meter.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / rowsPerPage);
  const paginated = sorted.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Revenue chart line data
  const revData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Current Month (₹)',
        data: [42000, 45000, 48000, 44000, 46000, 48650, 52000],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.05)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Previous Month (₹)',
        data: [39000, 41000, 43000, 42000, 43500, 45000, 47000],
        borderColor: '#94a3b8',
        borderDash: [5, 5],
        fill: false,
        tension: 0.4,
      },
    ],
  };

  // Energy consumption chart bar data
  const energyMock = {
    daily: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], data: [120, 150, 140, 160, 130, 180, 190] },
    weekly: { labels: ['W1', 'W2', 'W3', 'W4'], data: [850, 920, 890, 950] },
    monthly: { labels: ['Apr', 'May', 'Jun'], data: [3600, 3800, 4100] },
  };

  const currentEnergy = energyMock[energyFilter];

  const consumptionData = {
    labels: currentEnergy.labels,
    datasets: [
      {
        label: 'Consumption (kWh)',
        data: currentEnergy.data,
        backgroundColor: '#10b981',
        borderRadius: 6,
      },
    ],
  };

  // Theft risk breakdown doughnut data
  const riskCounts = {
    high: consumers.filter((c) => c.risk === 'High').length,
    medium: consumers.filter((c) => c.risk === 'Medium').length,
    low: consumers.filter((c) => c.risk === 'Low').length,
  };

  const riskData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [
      {
        data: [riskCounts.high, riskCounts.medium, riskCounts.low],
        backgroundColor: ['#EF4444', '#F59E0B', '#10B981'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Administrative Dashboard
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Grid energy dispatch, remote load switches, and machine learning anomalies
        </p>
      </div>

      {/* Row 1: Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard label="Total Consumers" value={stats.totalConsumers} icon={MdPeople} color="from-blue-500 to-blue-600" />
        <StatCard label="Online Meters" value={stats.onlineMeters} icon={MdWifi} color="from-emerald-500 to-emerald-600" />
        <StatCard label="Offline Meters" value={stats.offlineMeters} icon={MdWifiOff} color="from-gray-500 to-gray-600" />
        <StatCard label="Suspicious Flags" value={stats.suspiciousConsumers} icon={MdWarning} color="from-amber-500 to-amber-600" />
        <StatCard label="Today's Revenue" value={stats.todayRevenue} unit="₹" icon={MdCurrencyRupee} color="from-violet-500 to-violet-600" />
        <StatCard label="Theft Cases" value={stats.theftCases} icon={MdSecurity} color="from-red-500 to-red-600" />
      </div>

      {/* Row 2: Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Overview */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[320px] relative transition-colors duration-300">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight">
              Revenue Overview & Growth
            </h4>
            <span className="text-[10px] text-success font-bold">+8.1% vs last month</span>
          </div>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Line data={revData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Theft Risk Doughnut */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[320px] flex flex-col justify-between transition-colors duration-300">
          <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight border-b border-gray-50 dark:border-darkborder/50 pb-2">
            Theft Risk Distribution
          </h4>
          <div className="flex-1 relative min-h-[140px] flex items-center justify-center py-2">
            <div className="w-full h-full absolute inset-0">
              <Doughnut data={riskData} options={{ responsive: true, maintainAspectRatio: false, cutout: '70%' }} />
            </div>
            <div className="text-center pointer-events-none">
              <span className="text-[9px] text-gray-400 font-bold uppercase">Total Cases</span>
              <span className="text-xl font-black text-gray-800 dark:text-white block">{stats.theftCases}</span>
            </div>
          </div>
          <div className="flex justify-around text-[10px] font-bold text-gray-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-danger" /> High: {riskCounts.high}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Med: {riskCounts.medium}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Low: {riskCounts.low}</span>
          </div>
        </div>
      </div>

      {/* Row 3: Live Consumer Status Table */}
      <div className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm overflow-hidden transition-colors duration-300">
        <div className="p-4 border-b border-gray-50 dark:border-darkborder/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <h3 className="font-black text-xs text-gray-800 dark:text-white uppercase tracking-tight">
            Live Consumer Node Registry
          </h3>
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search consumers, meters..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-1.5 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500"
            />
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-darkbg/50 text-gray-400 dark:text-gray-500 font-bold border-b border-gray-100 dark:border-darkborder/50">
                {['id', 'name', 'power', 'voltage', 'risk', 'status', 'lastUpdated'].map((f) => (
                  <th key={f} onClick={() => handleSort(f)} className="p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-darkbg select-none">
                    <div className="flex items-center gap-0.5 capitalize">
                      <span>{f === 'lastUpdated' ? 'Last Updated' : f}</span>
                      {sortField === f ? (sortDirection === 'asc' ? <MdArrowUpward size={12} /> : <MdArrowDownward size={12} />) : null}
                    </div>
                  </th>
                ))}
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-darkborder/55 text-gray-700 dark:text-gray-300 font-medium">
              {paginated.length > 0 ? (
                paginated.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50/50 dark:hover:bg-darkbg/20 transition-colors">
                    <td className="p-3 font-bold text-primary-600 dark:text-primary-400">{c.id}</td>
                    <td className="p-3 font-bold text-gray-900 dark:text-white">{c.name}</td>
                    <td className="p-3 tabular-nums">{c.power} W</td>
                    <td className="p-3 tabular-nums">{c.voltage} V</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        c.risk === 'High' ? 'bg-danger/10 text-danger' : c.risk === 'Medium' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                      }`}>
                        {c.risk}
                      </span>
                    </td>
                    <td className="p-3 font-bold">
                      <span className={c.status === 'Connected' ? 'text-success' : 'text-danger'}>
                        ● {c.status}
                      </span>
                    </td>
                    <td className="p-3 text-gray-400">{c.lastUpdated}</td>
                    <td className="p-3">
                      <div className="flex justify-center gap-1 text-[10px] font-bold">
                        <button onClick={() => handleAction('view', c)} className="px-2 py-1 bg-gray-50 dark:bg-darkbg border border-gray-200 dark:border-darkborder rounded-lg hover:text-primary-500 cursor-pointer">
                          View
                        </button>
                        <button onClick={() => handleAction('inspect', c)} className="px-2 py-1 bg-amber-50 dark:bg-amber-950/20 border border-warning/30 text-warning rounded-lg hover:bg-warning hover:text-white cursor-pointer">
                          Inspect
                        </button>
                        <button onClick={() => handleAction('disconnect', c)} className={`px-2 py-1 border rounded-lg flex items-center gap-0.5 cursor-pointer ${
                          c.status === 'Connected'
                            ? 'bg-red-50 dark:bg-red-950/20 border-danger/30 text-danger hover:bg-danger hover:text-white'
                            : 'bg-emerald-50 dark:bg-emerald-950/20 border-success/30 text-success hover:bg-success hover:text-white'
                        }`}>
                          <MdPowerOff size={12} />
                          <span>{c.status === 'Connected' ? 'Cut' : 'Pulse'}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-gray-400 font-bold">No consumers match your search query</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        {totalPages > 1 && (
          <div className="p-3 bg-gray-50 dark:bg-darkbg/30 border-t border-gray-100 dark:border-darkborder/50 flex items-center justify-between text-xs font-bold text-gray-500">
            <span>Page {currentPage} of {totalPages}</span>
            <div className="flex gap-2">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="px-2.5 py-1 rounded border border-gray-200 dark:border-darkborder disabled:opacity-40 cursor-pointer hover:bg-white dark:hover:bg-darkcard">
                Prev
              </button>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="px-2.5 py-1 rounded border border-gray-200 dark:border-darkborder disabled:opacity-40 cursor-pointer hover:bg-white dark:hover:bg-darkcard">
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Row 4: Energy Consumption + Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Energy bar chart */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[320px] relative transition-colors duration-300">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight">
              Grid Load Dispatched (MWh)
            </h4>
            <select value={energyFilter} onChange={(e) => setEnergyFilter(e.target.value)} className="text-xs font-bold bg-gray-50 dark:bg-darkbg border border-gray-200 dark:border-darkborder rounded-xl px-2 py-1 focus:outline-none">
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Bar data={consumptionData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Recent Alerts Panel */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[320px] flex flex-col justify-between transition-colors duration-300">
          <h4 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight pb-2 border-b border-gray-50 dark:border-darkborder/50">
            Critical Grid Alarms
          </h4>
          <div className="flex-1 overflow-y-auto space-y-2.5 py-3 pr-1 custom-scrollbar">
            {alerts.slice(0, 4).map((a) => (
              <div key={a.id} className="p-2.5 bg-gray-50 dark:bg-darkbg/50 border-l-4 border-l-red-500 rounded-xl flex justify-between items-start">
                <div>
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-200 leading-tight">{a.text}</p>
                  <span className="text-[9px] text-gray-400 block mt-1">{a.time} · {a.priority}</span>
                </div>
                <span className="text-[8px] bg-red-100 dark:bg-red-950/20 text-red-500 font-bold px-1.5 py-0.5 rounded uppercase">
                  {a.status}
                </span>
              </div>
            ))}
          </div>
          <Link to="/admin/alerts" className="text-center text-[10px] font-bold text-primary-500 hover:underline">
            Manage All Alarms ➜
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
