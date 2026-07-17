import { useState } from 'react';
import Swal from 'sweetalert2';
import { MdFeedback, MdCheck, MdDelete } from 'react-icons/md';

const initialComplaints = [
  { id: 1, consumerId: 'CID-001', name: 'Ramesh Kumar', subject: 'Unexpected bill jump', desc: 'My bill prediction shows an increase of 25% but my appliance load is unchanged.', date: '12 Jul 2026', status: 'Investigating' },
  { id: 2, consumerId: 'CID-005', name: 'Priya Sharma', subject: 'Voltage dips daily', desc: 'Every evening at around 7:30 PM, my voltage reading drops to 195V causing lights to flicker.', date: '14 Jul 2026', status: 'Pending' },
  { id: 3, consumerId: 'CID-004', name: 'Karan Singh', subject: 'Smart meter offline sync delay', desc: 'Meter took 6 hours to sync my historical telemetry logs yesterday.', date: '15 Jul 2026', status: 'Resolved' },
];

const Complaints = () => {
  const [complaints, setComplaints] = useState(initialComplaints);

  const handleResolve = (id) => {
    setComplaints(prev =>
      prev.map(c => c.id === id ? { ...c, status: 'Resolved' } : c)
    );
    Swal.fire({
      icon: 'success',
      title: 'Complaint Resolved',
      text: 'Marked as resolved successfully.',
      confirmButtonColor: '#22c55e',
    });
  };

  const handleDelete = (id) => {
    setComplaints(prev => prev.filter(c => c.id !== id));
    Swal.fire({
      icon: 'success',
      title: 'Deleted',
      text: 'Complaint logged record removed.',
      confirmButtonColor: '#EF4444',
    });
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase flex items-center gap-2">
          Complaints Registry <MdFeedback className="text-primary-500" size={24} />
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Manage consumer service inquiries, voltage dip reports, and sync issues
        </p>
      </div>

      {/* Complaints List Table */}
      <div className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-sm overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-darkbg/50 text-gray-400 dark:text-gray-500 font-bold border-b border-gray-100 dark:border-darkborder/50">
                <th className="p-4">Consumer</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Description</th>
                <th className="p-4">Received Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-darkborder/55 text-gray-700 dark:text-gray-300">
              {complaints.length > 0 ? (
                complaints.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50/50 dark:hover:bg-darkbg/20 transition-colors font-medium">
                    <td className="p-4">
                      <p className="font-bold text-gray-900 dark:text-white">{c.name}</p>
                      <span className="text-[10px] text-gray-400 font-bold">ID: {c.consumerId}</span>
                    </td>
                    <td className="p-4 font-bold">{c.subject}</td>
                    <td className="p-4 max-w-xs truncate" title={c.desc}>{c.desc}</td>
                    <td className="p-4 text-gray-400">{c.date}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                        c.status === 'Pending' ? 'bg-danger/10 text-danger' : c.status === 'Investigating' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-1.5 text-[10px] font-bold">
                        {c.status !== 'Resolved' && (
                          <button
                            onClick={() => handleResolve(c.id)}
                            className="px-2.5 py-1 bg-success/10 hover:bg-success hover:text-white text-success rounded-xl border border-success/20 cursor-pointer transition-all"
                          >
                            Resolve
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="px-2.5 py-1 bg-red-50 dark:bg-red-950/20 border border-danger/20 text-danger rounded-xl hover:bg-danger hover:text-white cursor-pointer transition-all"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400 font-bold">No customer complaints logged</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Complaints;
