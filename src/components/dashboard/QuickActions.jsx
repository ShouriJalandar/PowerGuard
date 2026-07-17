import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import {
  MdPersonAdd,
  MdSend,
  MdPowerOff,
  MdFileDownload,
} from 'react-icons/md';

const actions = [
  { id: 'add', label: 'Add Consumer', icon: MdPersonAdd, color: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white border-blue-500/20' },
  { id: 'notify', label: 'Send Alert', icon: MdSend, color: 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white border-emerald-500/20' },
  { id: 'disconnect', label: 'Toggle Power', icon: MdPowerOff, color: 'bg-red-500/10 text-red-500 hover:bg-red-50 hover:text-red-500 border-red-500/20' },
  { id: 'report', label: 'Get Report', icon: MdFileDownload, color: 'bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white border-amber-500/20' },
];

const QuickActions = () => {
  const handleAction = (id) => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    if (id === 'add') {
      Swal.fire({
        ...swalConfig,
        title: 'Add Consumer Meter',
        input: 'text',
        inputPlaceholder: 'Enter 10-digit Meter Number...',
        showCancelButton: true,
        confirmButtonText: 'Register Meter',
        confirmButtonColor: '#2563eb',
        preConfirm: (value) => {
          if (!value || value.length < 5) {
            Swal.showValidationMessage('Please enter a valid meter ID');
          }
          return value;
        },
      }).then((res) => {
        if (res.isConfirmed) {
          Swal.fire({
            ...swalConfig,
            icon: 'success',
            title: 'Meter Registered',
            text: `Meter ID ${res.value} registered to your profile.`,
            confirmButtonColor: '#22c55e',
          });
        }
      });
    } else if (id === 'notify') {
      Swal.fire({
        ...swalConfig,
        title: 'Send Alert Notification',
        input: 'textarea',
        inputPlaceholder: 'Type warning message to meter display...',
        showCancelButton: true,
        confirmButtonText: 'Broadcast Alert',
        confirmButtonColor: '#2563eb',
      }).then((res) => {
        if (res.isConfirmed && res.value) {
          Swal.fire({
            ...swalConfig,
            icon: 'success',
            title: 'Alert Sent',
            text: 'Warning broadcasted to IoT smart terminal.',
            confirmButtonColor: '#22c55e',
          });
        }
      });
    } else if (id === 'disconnect') {
      Swal.fire({
        ...swalConfig,
        title: '⚠️ EMERGENCY SHUTDOWN',
        text: 'Are you sure you want to disconnect remote power supply to the main meter? This will cut all power supply immediately.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'DISCONNECT NOW',
        cancelButtonText: 'Abort',
        confirmButtonColor: '#EF4444',
        cancelButtonColor: '#2563eb',
      }).then((res) => {
        if (res.isConfirmed) {
          Swal.fire({
            ...swalConfig,
            icon: 'error',
            title: 'Power Disconnected',
            text: 'Remote switch operated. Load supply CUT.',
            confirmButtonColor: '#EF4444',
          });
        }
      });
    } else if (id === 'report') {
      Swal.fire({
        ...swalConfig,
        title: 'Generate Consumption Report',
        text: 'Compile last 30 days IoT telemetry and tariff summary?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Compile PDF',
        confirmButtonColor: '#2563eb',
      }).then((res) => {
        if (res.isConfirmed) {
          let timerInterval;
          Swal.fire({
            ...swalConfig,
            title: 'Compiling PDF...',
            html: 'Assembling telemetry tables in <b></b>ms.',
            timer: 1500,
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
            Swal.fire({
              ...swalConfig,
              icon: 'success',
              title: 'Report Ready',
              text: 'PowerGuard-Report-June-2026.pdf downloaded.',
              confirmButtonColor: '#22c55e',
            });
          });
        }
      });
    }
  };

  return (
    <div className="bg-white dark:bg-darkcard rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-darkborder transition-colors duration-300 flex flex-col h-[200px]">
      <h3 className="font-black text-sm text-gray-800 dark:text-white tracking-tight uppercase mb-4 border-b border-gray-50 dark:border-darkborder/50 pb-2">
        Quick System Actions
      </h3>

      <div className="grid grid-cols-2 gap-3 flex-1">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <motion.button
              key={act.id}
              onClick={() => handleAction(act.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2.5 justify-center rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${act.color}`}
            >
              <Icon size={16} />
              <span>{act.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
