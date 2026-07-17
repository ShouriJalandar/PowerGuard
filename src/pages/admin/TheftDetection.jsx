import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../../contexts/AdminContext';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { MdSearch, MdArrowForward, MdShield } from 'react-icons/md';

ChartJS.register(ArcElement, Tooltip, Legend);

const TheftDetection = () => {
  const { consumers } = useAdmin();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');

  // Filter lists of suspicious nodes
  const suspiciousList = consumers.filter(c => c.risk === 'High' || c.risk === 'Medium');

  const filtered = suspiciousList.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === 'All' || c.risk === riskFilter;
    return matchesSearch && matchesRisk;
  });

  const highCount = consumers.filter(c => c.risk === 'High').length;
  const mediumCount = consumers.filter(c => c.risk === 'Medium').length;
  const lowCount = consumers.filter(c => c.risk === 'Low').length;

  const chartData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [
      {
        data: [highCount, mediumCount, lowCount],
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
          AI Theft Detection Center
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          ML classification of energy deviations, shunt lines, and bypassing signatures
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Chart */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex flex-col justify-between transition-colors h-[320px]">
          <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight pb-2 border-b border-gray-50 dark:border-darkborder/50">
            Node Risk Profiles
          </h3>

          <div className="flex-1 relative min-h-[160px] flex items-center justify-center my-2">
            <div className="w-full h-full absolute inset-0">
              <Doughnut data={chartData} options={{ responsive: true, maintainAspectRatio: false, cutout: '70%' }} />
            </div>
            <div className="text-center pointer-events-none">
              <span className="text-[9px] text-gray-400 font-bold uppercase block leading-none">Suspicious</span>
              <span className="text-xl font-black text-gray-800 dark:text-white block mt-1 leading-none">
                {highCount + mediumCount}
              </span>
            </div>
          </div>

          <div className="flex justify-around text-[10px] font-bold text-gray-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-danger" /> High: {highCount}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Med: {mediumCount}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Low: {lowCount}</span>
          </div>
        </div>

        {/* Right side: Suspicious Case lists (col-span-2) */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors flex flex-col h-[320px]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex-shrink-0">
            <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight">
              Suspected Bypass Queue
            </h3>
            
            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative w-full sm:w-44">
                <input
                  type="text"
                  placeholder="Search suspicious..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-4 py-1 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500"
                />
                <MdSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              </div>
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-darkborder rounded-xl px-2 py-1 focus:outline-none"
              >
                <option value="All">All Risks</option>
                <option value="High">High Risk</option>
                <option value="Medium">Medium Risk</option>
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <div
                  key={c.id}
                  onClick={() => navigate(`/admin/theft-investigation`, { state: { consumerId: c.id } })}
                  className="p-3 bg-gray-50 dark:bg-darkbg/50 hover:bg-gray-100/70 dark:hover:bg-darkbg rounded-xl border border-gray-100 dark:border-darkborder/50 flex items-center justify-between transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl flex items-center justify-center ${
                      c.risk === 'High' ? 'bg-red-500/10 text-danger' : 'bg-amber-500/10 text-warning'
                    }`}>
                      <MdShield size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800 dark:text-gray-200 leading-tight">{c.name}</p>
                      <span className="text-[9px] text-gray-400 font-bold block mt-0.5">ID: {c.id} · Meter: {c.meter}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      c.risk === 'High' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
                    }`}>
                      {c.risk}
                    </span>
                    <MdArrowForward className="text-gray-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" size={16} />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 text-center font-bold py-8">No suspicious nodes match current search</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheftDetection;
