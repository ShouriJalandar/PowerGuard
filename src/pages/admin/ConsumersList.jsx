import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../../contexts/AdminContext';
import Swal from 'sweetalert2';
import {
  MdSearch,
  MdArrowUpward,
  MdArrowDownward,
  MdPowerOff,
  MdFilterList,
} from 'react-icons/md';

const ConsumersList = () => {
  const { consumers, disconnectPower, reconnectPower } = useAdmin();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const handleAction = (action, consumer) => {
    if (action === 'inspect') {
      navigate(`/admin/theft-investigation`, { state: { consumerId: consumer.id } });
    } else if (action === 'disconnect') {
      const isConnected = consumer.status === 'Connected';
      Swal.fire({
        title: isConnected ? 'Confirm Power Disconnection' : 'Confirm Power Reconnection',
        text: isConnected
          ? `You are about to disconnect electricity supply for ${consumer.name} (${consumer.id}).`
          : `You are about to reconnect electricity supply for ${consumer.name} (${consumer.id}).`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: isConnected ? 'Disconnect' : 'Reconnect',
        cancelButtonText: 'Cancel',
        confirmButtonColor: isConnected ? '#EF4444' : '#22c55e',
        cancelButtonColor: '#2563eb',
      }).then((res) => {
        if (res.isConfirmed) {
          if (isConnected) {
            disconnectPower(consumer.id);
            Swal.fire('Disconnected', 'Electricity cut command sent.', 'success');
          } else {
            reconnectPower(consumer.id);
            Swal.fire('Reconnected', 'Power restoration signal sent.', 'success');
          }
        }
      });
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Search & filter
  const filtered = consumers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.meter.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === 'All' || c.risk === riskFilter;
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesRisk && matchesStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / rowsPerPage);
  const paginated = sorted.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Consumer Registry
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Detailed logs and active states of registered consumer meters
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-darkcard p-4 rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between transition-colors">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search by ID, name, meter..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="w-full pl-10 pr-4 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500"
          />
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <span className="text-xs font-bold text-gray-400 flex items-center gap-1"><MdFilterList /> Filters</span>
          
          <select
            value={riskFilter}
            onChange={(e) => { setRiskFilter(e.target.value); setCurrentPage(1); }}
            className="text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="All">All Risks</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Connected">Connected Only</option>
            <option value="Disconnected">Disconnected Only</option>
          </select>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-darkbg/50 text-gray-400 dark:text-gray-500 font-bold border-b border-gray-100 dark:border-darkborder/50">
                {['id', 'name', 'meter', 'power', 'voltage', 'risk', 'status'].map((f) => (
                  <th key={f} onClick={() => handleSort(f)} className="p-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-darkbg select-none">
                    <div className="flex items-center gap-0.5 capitalize">
                      <span>{f}</span>
                      {sortField === f ? (sortDirection === 'asc' ? <MdArrowUpward size={14} /> : <MdArrowDownward size={14} />) : null}
                    </div>
                  </th>
                ))}
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 dark:divide-darkborder/55 text-gray-700 dark:text-gray-300">
              {paginated.length > 0 ? (
                paginated.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50/50 dark:hover:bg-darkbg/20 transition-colors font-medium">
                    <td className="p-4 font-bold text-primary-600">{c.id}</td>
                    <td className="p-4 font-bold text-gray-900 dark:text-white">{c.name}</td>
                    <td className="p-4 font-mono">{c.meter}</td>
                    <td className="p-4 tabular-nums">{c.power} W</td>
                    <td className="p-4 tabular-nums">{c.voltage} V</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        c.risk === 'High' ? 'bg-danger/10 text-danger' : c.risk === 'Medium' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                      }`}>
                        {c.risk}
                      </span>
                    </td>
                    <td className="p-4 font-bold">
                      <span className={c.status === 'Connected' ? 'text-success' : 'text-danger'}>
                        ● {c.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center gap-1.5 text-[10px] font-bold">
                        <button onClick={() => handleAction('inspect', c)} className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/20 border border-warning/30 text-warning rounded-xl hover:bg-warning hover:text-white cursor-pointer transition-all">
                          Inspect
                        </button>
                        <button onClick={() => handleAction('disconnect', c)} className={`px-3 py-1.5 border rounded-xl flex items-center gap-0.5 cursor-pointer transition-all ${
                          c.status === 'Connected'
                            ? 'bg-red-50 dark:bg-red-950/20 border-danger/30 text-danger hover:bg-danger hover:text-white'
                            : 'bg-emerald-50 dark:bg-emerald-950/20 border-success/30 text-success hover:bg-success hover:text-white'
                        }`}>
                          <MdPowerOff size={12} />
                          <span>{c.status === 'Connected' ? 'Disconnect' : 'Reconnect'}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-400 font-bold">No consumer meters match your filters</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 bg-gray-50 dark:bg-darkbg/30 border-t border-gray-100 dark:border-darkborder/50 flex items-center justify-between text-xs text-gray-500 font-bold">
            <span>Page {currentPage} of {totalPages}</span>
            <div className="flex gap-2">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="px-3 py-1 rounded-xl border border-gray-200 dark:border-darkborder disabled:opacity-40 cursor-pointer hover:bg-white dark:hover:bg-darkcard">
                Prev
              </button>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="px-3 py-1 rounded-xl border border-gray-200 dark:border-darkborder disabled:opacity-40 cursor-pointer hover:bg-white dark:hover:bg-darkcard">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsumersList;
