import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import Swal from 'sweetalert2';
import { MdSettings, MdColorLens, MdNotifications, MdDeveloperMode } from 'react-icons/md';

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
  const [colorTheme, setColorTheme] = useState('blue');
  const [notifs, setNotifs] = useState({ alarm: true, email: false, slack: true });
  const [simulation, setSimulation] = useState({ delay: true, logging: true, mockData: true });

  const handleSave = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: 'success',
      title: 'Portal Configs Saved',
      text: 'Administrative preferences updated successfully.',
      confirmButtonColor: '#22c55e',
    });
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Portal Configurations
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Configure security notifications, color modes, and remote hardware relays
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance & Alerts */}
        <div className="space-y-6">
          {/* Appearance */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-150 dark:border-darkborder shadow-sm transition-colors">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdColorLens className="text-primary-500" size={18} />
              <span>Appearance & Swatches</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Dark Interface Mode</span>
                  <p className="text-[10px] text-gray-400">Optimize screen visibility in dark environments.</p>
                </div>
                <CustomToggle checked={isDark} onChange={toggleTheme} />
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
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

          {/* Admin Notifications */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-150 dark:border-darkborder shadow-sm transition-colors">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdNotifications className="text-primary-500" size={18} />
              <span>Alarm Channels</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Critical Alarms Notification</span>
                  <p className="text-[10px] text-gray-400">Trigger browser audio beep when meter tampering occurs.</p>
                </div>
                <CustomToggle checked={notifs.alarm} onChange={(val) => setNotifs({ ...notifs, alarm: val })} />
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">System Logs Email Digests</span>
                  <p className="text-[10px] text-gray-400">Receive daily PDF compilations of load fluctuations.</p>
                </div>
                <CustomToggle checked={notifs.email} onChange={(val) => setNotifs({ ...notifs, email: val })} />
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Developer Slack Webhooks</span>
                  <p className="text-[10px] text-gray-400">Post relay cutoff operations directly to Slack channel.</p>
                </div>
                <CustomToggle checked={notifs.slack} onChange={(val) => setNotifs({ ...notifs, slack: val })} />
              </div>
            </div>
          </div>
        </div>

        {/* Relay Simulation & Demo Mode */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-150 dark:border-darkborder shadow-sm transition-colors flex flex-col justify-between h-full">
          <div>
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdDeveloperMode className="text-primary-500" size={18} />
              <span>Diagnostics & Hardware Simulation</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Simulate Hardware Delay</span>
                  <p className="text-[10px] text-gray-400">Add 2s delay to remote relay commands to mimic cellular latency.</p>
                </div>
                <CustomToggle checked={simulation.delay} onChange={(val) => setSimulation({ ...simulation, delay: val })} />
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Verbose Event Logs</span>
                  <p className="text-[10px] text-gray-400">Dump raw JSON packet transmissions in Live Monitoring console.</p>
                </div>
                <CustomToggle checked={simulation.logging} onChange={(val) => setSimulation({ ...simulation, logging: val })} />
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Simulated load fluctuations</span>
                  <p className="text-[10px] text-gray-400">Introduce random voltage and wattage drifts into charts.</p>
                </div>
                <CustomToggle checked={simulation.mockData} onChange={(val) => setSimulation({ ...simulation, mockData: val })} />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 dark:border-darkborder/50 flex justify-end mt-6">
            <button
              onClick={handleSave}
              className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-black uppercase flex items-center gap-1.5 cursor-pointer shadow-lg shadow-primary-500/20"
            >
              <MdSettings /> Save Configurations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
