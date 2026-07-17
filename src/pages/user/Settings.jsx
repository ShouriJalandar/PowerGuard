import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import Swal from 'sweetalert2';
import { MdColorLens, MdNotifications, MdLanguage, MdSecurity, MdDeleteForever, MdSave } from 'react-icons/md';

const CustomToggle = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`w-9 h-5 rounded-full relative transition-colors duration-200 focus:outline-none flex-shrink-0 cursor-pointer ${
      checked ? 'bg-primary-600' : 'bg-gray-200 dark:bg-darkborder'
    }`}
  >
    <span
      className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.8 left-0.8 transition-transform duration-200 ${
        checked ? 'translate-x-4' : 'translate-x-0'
      }`}
    />
  </button>
);

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const [notifs, setNotifs] = useState({ email: true, sms: false, push: true, sound: true });
  const [lang, setLang] = useState('English');
  const [colorTheme, setColorTheme] = useState('blue');

  // Password fields
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' });

  const handlePwdChange = (e) => {
    e.preventDefault();
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    if (pwd.next !== pwd.confirm) {
      Swal.fire({
        ...swalConfig,
        icon: 'error',
        title: 'Error',
        text: 'New passwords do not match!',
        confirmButtonColor: '#EF4444',
      });
      return;
    }

    Swal.fire({
      ...swalConfig,
      icon: 'success',
      title: 'Password Updated',
      text: 'Your account password has been successfully updated.',
      confirmButtonColor: '#22c55e',
    }).then(() => {
      setPwd({ current: '', next: '', confirm: '' });
    });
  };

  const handleDeleteAccount = () => {
    const swalConfig = {
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    };

    Swal.fire({
      ...swalConfig,
      title: 'Delete Account?',
      text: 'This action is irreversible and will delete your meter logs. Type "DELETE" to confirm:',
      input: 'text',
      inputPlaceholder: 'Type DELETE...',
      showCancelButton: true,
      confirmButtonText: 'Permanently Delete',
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#2563eb',
      preConfirm: (val) => {
        if (val !== 'DELETE') {
          Swal.showValidationMessage('Verification failed');
        }
        return val;
      },
    }).then((res) => {
      if (res.isConfirmed) {
        Swal.fire({
          ...swalConfig,
          icon: 'success',
          title: 'Account Deleted',
          text: 'PowerGuard account has been terminated.',
          confirmButtonColor: '#EF4444',
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Settings & Configurations
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Manage system preferences, notifications, and security protocols
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Appearance & Notification */}
        <div className="space-y-6">
          {/* Appearance */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdColorLens className="text-primary-500" size={18} />
              <span>Appearance</span>
            </h3>

            <div className="space-y-4">
              {/* Dark Mode toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Dark Interface Mode</span>
                  <p className="text-[10px] text-gray-400">Optimize screen visibility in dark environments.</p>
                </div>
                <CustomToggle checked={isDark} onChange={toggleTheme} />
              </div>

              {/* Theme swatches */}
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/55 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Accent Theme Color</span>
                  <p className="text-[10px] text-gray-400">Personalize dashboard indicator color.</p>
                </div>
                <div className="flex items-center gap-2">
                  {['blue', 'violet', 'emerald', 'amber'].map((t) => {
                    const colors = {
                      blue: 'bg-blue-600 ring-blue-600',
                      violet: 'bg-violet-600 ring-violet-600',
                      emerald: 'bg-emerald-600 ring-emerald-600',
                      amber: 'bg-amber-600 ring-amber-600',
                    };
                    return (
                      <button
                        key={t}
                        onClick={() => setColorTheme(t)}
                        className={`w-5 h-5 rounded-full ${colors[t]} cursor-pointer ${
                          colorTheme === t ? 'ring-2 ring-offset-2 dark:ring-offset-darkcard' : ''
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdNotifications className="text-primary-500" size={18} />
              <span>Notifications</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Email Reports</span>
                  <p className="text-[10px] text-gray-400">Receive weekly PDF consumption summaries.</p>
                </div>
                <CustomToggle checked={notifs.email} onChange={(val) => setNotifs({ ...notifs, email: val })} />
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Critical SMS Warnings</span>
                  <p className="text-[10px] text-gray-400">Get text messages on power cut or overload anomaly.</p>
                </div>
                <CustomToggle checked={notifs.sms} onChange={(val) => setNotifs({ ...notifs, sms: val })} />
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Real-time Push Alerts</span>
                  <p className="text-[10px] text-gray-400">Browser/Mobile notifications for voltage drops.</p>
                </div>
                <CustomToggle checked={notifs.push} onChange={(val) => setNotifs({ ...notifs, push: val })} />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Security & Language */}
        <div className="space-y-6">
          {/* Security (Change Password) */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdSecurity className="text-primary-500" size={18} />
              <span>Change Password</span>
            </h3>

            <form onSubmit={handlePwdChange} className="space-y-3">
              <div>
                <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  value={pwd.current}
                  onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
                  className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-1.5 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">New Password</label>
                <input
                  type="password"
                  required
                  value={pwd.next}
                  onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
                  className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-1.5 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={pwd.confirm}
                  onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
                  className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-1.5 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none focus:border-primary-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Update Password
              </button>
            </form>
          </div>

          {/* Privacy & Language */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdLanguage className="text-primary-500" size={18} />
              <span>Language & Privacy</span>
            </h3>

            <div className="space-y-4">
              {/* Language selection dropdown */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Primary Language</span>
                  <p className="text-[10px] text-gray-400">Select language for interface and bills.</p>
                </div>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="text-xs font-bold bg-gray-50 dark:bg-darkbg text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-darkborder rounded-xl px-3 py-1.5 focus:outline-none focus:border-primary-500"
                >
                  <option value="English">English</option>
                  <option value="Hindi">हिन्दी</option>
                  <option value="Tamil">தமிழ்</option>
                  <option value="Telugu">తెలుగు</option>
                </select>
              </div>

              {/* Red Delete Switch */}
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-danger">Terminate Account</span>
                  <p className="text-[10px] text-gray-400">Permanently close meter and erase all telemetry data.</p>
                </div>
                <button
                  onClick={handleDeleteAccount}
                  className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500 hover:text-white text-danger rounded-xl text-xs font-bold flex items-center gap-1 transition-all duration-200 cursor-pointer"
                >
                  <MdDeleteForever size={16} /> Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
