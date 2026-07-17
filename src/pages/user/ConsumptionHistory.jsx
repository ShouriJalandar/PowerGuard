import { useState } from 'react';
import { consumptionHistory } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import {
  MdSearch,
  MdFileDownload,
  MdChevronLeft,
  MdChevronRight,
  MdArrowUpward,
  MdArrowDownward,
  MdFilterList,
} from 'react-icons/md';

const ConsumptionHistory = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('dateObj');
  const [sortDirection, setSortDirection] = useState('desc'); // asc, desc
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const handleExport = (format) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
      timer: 1500,
      timerProgressBar: true,
      confirmButtonColor: '#2563eb',
    };

    Swal.fire({
      ...swalConfig,
      title: `Exporting to ${format.toUpperCase()}...`,
      html: `Creating report with <b>${filteredData.length}</b> records.`,
      didOpen: () => {
        Swal.showLoading();
      },
    }).then(() => {
      Swal.fire({
        ...swalConfig,
        timer: undefined,
        icon: 'success',
        title: 'Export Successful',
        text: `PowerGuard_Consumption_Report.${format.toLowerCase()} downloaded.`,
      });
    });
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  // Filter & Search Logic
  const filteredData = consumptionHistory.filter((row) => {
    const matchesSearch = row.date.toLowerCase().includes(search.toLowerCase()) || 
                          row.status.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort Logic
  const sortedData = [...filteredData].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'dateObj') {
      aVal = new Date(a.dateObj).getTime();
      bVal = new Date(b.dateObj).getTime();
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination Logic
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedData = sortedData.slice(startIndex, startIndex + rowsPerPage);

  const getStatusBadge = (status) => {
    if (status === 'Normal') return 'bg-success/10 text-success';
    if (status === 'High Usage') return 'bg-warning/10 text-warning';
    return 'bg-danger/10 text-danger';
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
            Consumption History
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Browse and filter historical electricity telemetry metrics
          </p>
        </div>

        {/* Exports */}
        <div className="flex items-center gap-2">
          {['pdf', 'xlsx', 'csv'].map((format) => (
            <button
              key={format}
              onClick={() => handleExport(format)}
              className="px-3 py-2 border border-gray-200 dark:border-darkborder rounded-xl bg-white dark:bg-darkcard text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-primary-500 hover:border-primary-500/50 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <MdFileDownload size={16} />
              <span className="uppercase">{format}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-darkcard p-4 rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between transition-colors duration-300">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search dates..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="w-full pl-10 pr-4 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
          />
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <span className="text-xs font-bold text-gray-400 dark:text-gray-500 flex items-center gap-1 flex-shrink-0">
            <MdFilterList size={16} /> Filter Status
          </span>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="w-full md:w-48 text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 focus:outline-none focus:border-primary-500 transition-colors"
          >
            <option value="All">All Statuses</option>
            <option value="Normal">Normal Only</option>
            <option value="High Usage">High Usage Only</option>
            <option value="Anomaly">Anomaly Only</option>
          </select>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm overflow-hidden transition-colors duration-300">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-darkbg/50 text-gray-400 dark:text-gray-500 font-bold border-b border-gray-100 dark:border-darkborder/50">
                {[
                  { field: 'dateObj', label: 'Date' },
                  { field: 'units', label: 'Consumed (kWh)' },
                  { field: 'cost', label: 'Estimated Cost' },
                  { field: 'avgVoltage', label: 'Avg Voltage' },
                  { field: 'peakPower', label: 'Peak Power' },
                  { field: 'status', label: 'Status' },
                ].map((col) => (
                  <th
                    key={col.field}
                    onClick={() => handleSort(col.field)}
                    className="p-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-darkbg/80 transition-colors select-none"
                  >
                    <div className="flex items-center gap-1">
                      <span>{col.label}</span>
                      {sortField === col.field ? (
                        sortDirection === 'asc' ? <MdArrowUpward size={14} /> : <MdArrowDownward size={14} />
                      ) : null}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-darkborder/50 text-gray-700 dark:text-gray-300">
              <AnimatePresence mode="wait">
                {paginatedData.length > 0 ? (
                  paginatedData.map((row) => (
                    <motion.tr
                      key={row.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-gray-50/50 dark:hover:bg-darkbg/20 transition-colors font-medium"
                    >
                      <td className="p-4 font-bold">{row.date}</td>
                      <td className="p-4 tabular-nums font-semibold">{row.units} kWh</td>
                      <td className="p-4 tabular-nums font-bold text-gray-900 dark:text-white">₹{row.cost}</td>
                      <td className="p-4 tabular-nums">{row.avgVoltage} V</td>
                      <td className="p-4 tabular-nums">{row.peakPower} W</td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${getStatusBadge(row.status)}`}>
                          {row.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-400 dark:text-gray-500 font-bold">
                      No records match the current filter search criteria
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 bg-gray-50 dark:bg-darkbg/30 border-t border-gray-100 dark:border-darkborder/50 flex items-center justify-between text-xs text-gray-500 font-bold">
            <span>
              Showing {startIndex + 1} - {Math.min(startIndex + rowsPerPage, filteredData.length)} of {filteredData.length} days
            </span>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="p-1.5 rounded-lg border border-gray-200 dark:border-darkborder hover:bg-white dark:hover:bg-darkcard disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <MdChevronLeft size={18} />
              </button>
              <span className="px-3">
                Page {currentPage} of {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="p-1.5 rounded-lg border border-gray-200 dark:border-darkborder hover:bg-white dark:hover:bg-darkcard disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <MdChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsumptionHistory;
