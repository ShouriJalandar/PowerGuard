import Swal from 'sweetalert2';
import { MdFileDownload, MdInsertDriveFile } from 'react-icons/md';

const reportTemplates = [
  { id: 'consumer', name: 'Consumer Registry Audit Summary', desc: 'Detailed index of all registered meters, addresses, and installation states.', size: '4.8 MB' },
  { id: 'theft', name: 'Theft Investigation & Risk Log', desc: 'Complete breakdown of suspected shunt bypasses, risk flags, and actions.', size: '2.1 MB' },
  { id: 'revenue', name: 'Revenue Overview & Slab Tariffs', desc: 'Compiled monthly revenues, slab slips, and seasonal billing projections.', size: '3.5 MB' },
  { id: 'power', name: 'Power Usage & Peak Load Telemetry', desc: 'IoT Wattage histories, RMS voltages, and packet keep-alive ratios.', size: '8.2 MB' },
];

const Reports = () => {
  const handleExport = (name, format) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
      timer: 1800,
      timerProgressBar: true,
      confirmButtonColor: '#2563eb',
    };

    Swal.fire({
      ...swalConfig,
      title: `Compiling ${format.toUpperCase()}...`,
      html: `Building file structure for: <b>${name}</b>`,
      didOpen: () => {
        Swal.showLoading();
      },
    }).then(() => {
      Swal.fire({
        ...swalConfig,
        timer: undefined,
        icon: 'success',
        title: 'Report Saved',
        text: `"${name}.${format.toLowerCase()}" saved to Downloads.`,
      });
    });
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Administrative Reports
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Compile grid stats, theft indicators, and consumer registries
        </p>
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTemplates.map((rep) => (
          <div
            key={rep.id}
            className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-150 dark:border-darkborder shadow-sm flex flex-col justify-between transition-colors h-[180px]"
          >
            <div>
              <div className="flex items-center gap-2 mb-2 text-primary-500">
                <MdInsertDriveFile size={20} />
                <span className="text-xs font-black uppercase tracking-tight">{rep.name}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold leading-relaxed">
                {rep.desc}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3 text-xs font-bold text-gray-400">
              <span>File size: {rep.size}</span>
              <div className="flex gap-2">
                {['pdf', 'xlsx', 'csv'].map((format) => (
                  <button
                    key={format}
                    onClick={() => handleExport(rep.name, format)}
                    className="px-2.5 py-1.5 bg-gray-50 dark:bg-darkbg border border-gray-200 dark:border-darkborder hover:border-primary-500/50 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg uppercase transition-all duration-150 cursor-pointer"
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
