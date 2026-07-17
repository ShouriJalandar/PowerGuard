import { useState } from 'react';
import { reports } from '../../data/mockData';
import Swal from 'sweetalert2';
import { MdFileDownload, MdFilterList, MdAddCircleOutline, MdInsertDriveFile } from 'react-icons/md';

const Reports = () => {
  const [filter, setFilter] = useState('All');
  const [allReports, setAllReports] = useState(() => reports);

  const handleDownload = (name, format) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
      timer: 1500,
      timerProgressBar: true,
      confirmButtonColor: '#2563eb',
    };

    Swal.fire({
      ...swalConfig,
      title: `Compiling ${format.toUpperCase()}...`,
      html: `Downloading report: <b>${name}</b>`,
      didOpen: () => {
        Swal.showLoading();
      },
    }).then(() => {
      Swal.fire({
        ...swalConfig,
        timer: undefined,
        icon: 'success',
        title: 'Download Ready',
        text: `${name}.${format.toLowerCase()} successfully saved.`,
      });
    });
  };

  const handleGenerateReport = () => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      ...swalConfig,
      title: 'Generate Custom Report',
      html: `
        <div class="flex flex-col gap-3 text-left">
          <div>
            <label class="block text-xs font-bold text-gray-400 mb-1">Report Type</label>
            <select id="swal-type" class="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white">
              <option value="Monthly">Monthly Summary</option>
              <option value="Quarterly">Quarterly Analysis</option>
              <option value="Annual">Annual Overview</option>
              <option value="Special">Anomaly Audit</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-gray-400 mb-1">Target Month / Year</label>
            <input id="swal-date" type="month" value="2026-06" class="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white">
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Generate',
      confirmButtonColor: '#2563eb',
      preConfirm: () => {
        const type = document.getElementById('swal-type').value;
        const dateInput = document.getElementById('swal-date').value;
        return { type, dateInput };
      },
    }).then((res) => {
      if (res.isConfirmed && res.value) {
        const { type, dateInput } = res.value;
        const dateObj = new Date(dateInput);
        const formattedDate = dateObj.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

        const newReport = {
          id: Date.now(),
          name: `${type} Consumption Report - ${formattedDate}`,
          type,
          date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          size: '1.8 MB',
          status: 'Ready',
        };

        setAllReports((prev) => [newReport, ...prev]);

        Swal.fire({
          ...swalConfig,
          icon: 'success',
          title: 'Report Compiled',
          text: `"${newReport.name}" is now ready for download.`,
          confirmButtonColor: '#22c55e',
        });
      }
    });
  };

  const filteredReports = allReports.filter((r) => filter === 'All' || r.type === filter);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
            Reports & Downloads
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Generate and export custom energy auditing reports
          </p>
        </div>

        <button
          onClick={handleGenerateReport}
          className="px-4 py-2 bg-primary-600 text-white rounded-xl text-xs font-bold hover:bg-primary-700 flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-primary-500/20"
        >
          <MdAddCircleOutline size={16} />
          <span>Generate Report</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 dark:border-darkborder text-xs font-bold select-none overflow-x-auto">
        {['All', 'Monthly', 'Quarterly', 'Annual', 'Special'].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`pb-2.5 px-4 border-b-2 flex-shrink-0 transition-all duration-200 ${
              filter === t
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600'
            }`}
          >
            {t} Reports
          </button>
        ))}
      </div>

      {/* Reports Table / List */}
      <div className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm overflow-hidden transition-colors duration-300">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-darkbg/50 text-gray-400 dark:text-gray-500 font-bold border-b border-gray-100 dark:border-darkborder/50">
                <th className="p-4">Report Name</th>
                <th className="p-4">Type</th>
                <th className="p-4">Created Date</th>
                <th className="p-4">File Size</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-darkborder/50 text-gray-700 dark:text-gray-300">
              {filteredReports.length > 0 ? (
                filteredReports.map((rep) => (
                  <tr key={rep.id} className="hover:bg-gray-50/50 dark:hover:bg-darkbg/20 transition-colors font-medium">
                    <td className="p-4 font-bold flex items-center gap-2">
                      <MdInsertDriveFile className="text-gray-400 flex-shrink-0" size={18} />
                      <span className="truncate max-w-[200px] sm:max-w-xs">{rep.name}</span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-900/30">
                        {rep.type}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400 dark:text-gray-500">{rep.date}</td>
                    <td className="p-4 text-gray-400 dark:text-gray-500 font-semibold">{rep.size}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1.5">
                        {['pdf', 'xlsx', 'csv'].map((format) => (
                          <button
                            key={format}
                            onClick={() => handleDownload(rep.name, format)}
                            className="px-2 py-1 bg-gray-50 dark:bg-darkbg border border-gray-100 dark:border-darkborder hover:border-primary-500/50 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-lg text-[10px] font-bold uppercase transition-all duration-150 cursor-pointer"
                          >
                            {format}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-400 dark:text-gray-500 font-bold">
                    No reports match the selected category
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
