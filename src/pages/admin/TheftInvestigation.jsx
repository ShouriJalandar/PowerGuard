import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAdmin } from '../../contexts/AdminContext';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from 'chart.js';
import Swal from 'sweetalert2';
import {
  MdSecurity,
  MdInfoOutline,
  MdArrowBack,
  MdCheckCircle,
  MdWarning,
  MdBuild,
  MdPowerOff,
} from 'react-icons/md';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const workflowSteps = [
  { id: 1, label: 'Normal Consumption', desc: 'IoT meter sends regular telemetry logs' },
  { id: 2, label: 'AI Pattern Match', desc: 'ML models detect shunt bypass / tampering signature' },
  { id: 3, label: 'Risk Generated', desc: 'Platform tags nodes as high or medium risk' },
  { id: 4, label: 'Admin Audit', desc: 'Inspect historical 6-month energy deviation graphs' },
  { id: 5, label: 'Warning Broadcasted', desc: 'Send alerts directly to consumer meter displays' },
  { id: 6, label: 'Relay Cuts Switch', desc: 'Emergency switch cut-off operated remotely' },
  { id: 7, label: 'Inspection Audit', desc: 'Audit team completes physical node inspect checks' },
  { id: 8, label: 'Grid Restored', desc: 'Relay re-enabled if audit clearance is verified' },
];

const TheftInvestigation = () => {
  const { consumers, markSafe, sendWarning, scheduleInspection, disconnectPower } = useAdmin();
  const location = useLocation();
  const navigate = useNavigate();

  // Selected consumer ID
  const routeConsumerId = location.state?.consumerId;
  const [selectedId, setSelectedId] = useState(routeConsumerId || consumers[0]?.id || '');
  const [notes, setNotes] = useState('');

  const activeConsumer = consumers.find((c) => c.id === selectedId) || consumers[0];

  // Mock 6-month historical consumption data
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Consumption (kWh)',
        data: activeConsumer?.risk === 'High' ? [210, 240, 290, 110, 80, 95] : [150, 160, 155, 170, 165, 180],
        borderColor: activeConsumer?.risk === 'High' ? '#EF4444' : '#3b82f6',
        backgroundColor: 'rgba(255, 255, 255, 0)',
        borderWidth: 3,
        pointRadius: 4,
        tension: 0.3,
      },
    ],
  };

  const handleAction = (type) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    if (type === 'safe') {
      Swal.fire({
        ...swalConfig,
        title: 'Mark Consumer Safe?',
        text: 'This will reset the risk level flag to Low.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Confirm Safe',
        confirmButtonColor: '#22c55e',
        cancelButtonColor: '#2563EB',
      }).then((res) => {
        if (res.isConfirmed) {
          markSafe(activeConsumer.id);
          Swal.fire({
            ...swalConfig,
            icon: 'success',
            title: 'Audit Complete',
            text: 'Risk flag cleared. Activity logged.',
            confirmButtonColor: '#22c55e',
          });
        }
      });
    } else if (type === 'warning') {
      sendWarning(activeConsumer.id);
    } else if (type === 'inspect') {
      scheduleInspection(activeConsumer.id);
    } else if (type === 'disconnect') {
      Swal.fire({
        ...swalConfig,
        title: 'Confirm Emergency Cutoff?',
        text: `Remotely Cut load supply for ${activeConsumer.name}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Disconnect',
        confirmButtonColor: '#EF4444',
        cancelButtonColor: '#2563eb',
      }).then((res) => {
        if (res.isConfirmed) {
          disconnectPower(activeConsumer.id);
          Swal.fire({
            ...swalConfig,
            icon: 'success',
            title: 'Load Supply Cut',
            text: 'Relay OFF switch activated.',
            confirmButtonColor: '#22c55e',
          });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase flex items-center gap-2">
            Theft Auditing Console <MdSecurity className="text-danger" size={24} />
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Analyze load patterns, review AI bypass logs, and dispatch audit warnings
          </p>
        </div>

        <button
          onClick={() => navigate('/admin/dashboard')}
          className="flex items-center gap-1.5 px-3 py-2 border border-gray-205 dark:border-darkborder rounded-xl text-xs font-bold text-gray-500 hover:text-primary-500 bg-white dark:bg-darkcard cursor-pointer"
        >
          <MdArrowBack size={16} />
          <span>Dashboard</span>
        </button>
      </div>

      {/* Selector dropdown */}
      <div className="bg-white dark:bg-darkcard p-4 rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm flex items-center justify-between transition-colors">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-400">Target Investigation Node:</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-darkborder rounded-xl px-3 py-1.5 focus:outline-none"
          >
            {consumers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.id})
              </option>
            ))}
          </select>
        </div>

        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
          activeConsumer?.risk === 'High' ? 'bg-danger/10 text-danger animate-pulse' : activeConsumer?.risk === 'Medium' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
        }`}>
          Risk Level: {activeConsumer?.risk}
        </span>
      </div>

      {/* Details & Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph (col-span-2) */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm h-[320px] relative transition-colors">
          <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-2">
            6-Month Consumption Deviation Graph (kWh)
          </h3>
          <div className="absolute inset-x-5 bottom-5 top-12">
            <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* AI report & notes */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex flex-col justify-between transition-colors">
          <div>
            <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-3 pb-2 border-b border-gray-55 dark:border-darkborder/50">
              AI Forensic Audit
            </h3>
            
            <div className="space-y-3 text-[11px] font-semibold text-gray-600 dark:text-gray-400">
              <div>
                <span className="text-gray-400 block text-[9px] uppercase">Telemetry Deviation</span>
                <span className="block mt-0.5 text-danger font-bold">
                  {activeConsumer?.risk === 'High' ? '▲ 62% Sudden drop in current draw.' : 'Stable current distribution.'}
                </span>
              </div>

              <div>
                <span className="text-gray-400 block text-[9px] uppercase">Suspected Bypass Reason</span>
                <p className="block mt-0.5 text-gray-800 dark:text-gray-200">
                  {activeConsumer?.risk === 'High'
                    ? 'Active shunt bypass suspected. Consumption dropped suddenly while household occupancy indicators remain high.'
                    : 'System parameters operating inside standard standard deviations.'}
                </p>
              </div>

              <div>
                <span className="text-gray-400 block text-[9px] uppercase">AI Confidence Score</span>
                <span className="block mt-0.5 font-bold text-gray-800 dark:text-white">
                  {activeConsumer?.risk === 'High' ? '92%' : '8%'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1">Inspection Notes</label>
            <input
              type="text"
              placeholder="Add verification notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Buttons Actions */}
      <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm flex flex-wrap gap-3 items-center justify-center transition-colors">
        <button
          onClick={() => handleAction('safe')}
          className="px-5 py-3 border border-success/30 hover:bg-success hover:text-white text-success rounded-xl text-xs font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer bg-emerald-50 dark:bg-emerald-950/20"
        >
          <MdCheckCircle size={16} /> Mark Safe
        </button>

        <button
          onClick={() => handleAction('warning')}
          className="px-5 py-3 border border-warning/30 hover:bg-warning hover:text-white text-warning rounded-xl text-xs font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer bg-amber-50 dark:bg-amber-950/20"
        >
          <MdWarning size={16} /> Send Warning
        </button>

        <button
          onClick={() => handleAction('inspect')}
          className="px-5 py-3 border border-primary-500/30 hover:bg-primary-500 hover:text-white text-primary-500 rounded-xl text-xs font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer bg-blue-50 dark:bg-blue-950/20"
        >
          <MdBuild size={16} /> Schedule Inspection
        </button>

        <button
          disabled={activeConsumer.status === 'Disconnected'}
          onClick={() => handleAction('disconnect')}
          className="px-5 py-3 border border-danger/30 hover:bg-danger hover:text-white text-danger rounded-xl text-xs font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer bg-red-50 dark:bg-red-950/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <MdPowerOff size={16} /> Disconnect Power
        </button>
      </div>

      {/* Theft Detection Workflow Timeline */}
      <div className="bg-white dark:bg-darkcard rounded-2xl p-6 border border-gray-100 dark:border-darkborder shadow-sm transition-colors">
        <h4 className="font-black text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-6 pb-2 border-b border-gray-50 dark:border-darkborder/50">
          Theft Detection & Mitigation Workflow
        </h4>

        {/* Workflow Horizontal scroll wrapper */}
        <div className="overflow-x-auto pb-4 custom-scrollbar">
          <div className="flex gap-4 min-w-[900px] justify-between relative py-2">
            {workflowSteps.map((step, idx) => (
              <div key={step.id} className="flex-1 relative flex flex-col items-center text-center">
                {/* Number Badge */}
                <div className="w-8 h-8 rounded-full bg-gradient-primary text-white flex items-center justify-center font-black text-xs z-10 shadow-md">
                  {step.id}
                </div>
                
                {/* Connecting arrow/line */}
                {idx < workflowSteps.length - 1 && (
                  <div className="absolute top-4 left-[60%] right-[-40%] h-0.5 bg-gray-200 dark:bg-darkborder z-0" />
                )}

                <span className="text-[10px] font-bold text-gray-800 dark:text-white mt-3 block">{step.label}</span>
                <p className="text-[9px] text-gray-400 mt-1 max-w-[120px] font-medium leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheftInvestigation;
