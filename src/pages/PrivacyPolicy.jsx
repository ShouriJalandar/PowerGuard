import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdElectricBolt, MdArrowBack } from 'react-icons/md';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-lightbg dark:bg-darkbg text-gray-800 dark:text-gray-200 transition-colors duration-300 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-darkcard rounded-2xl border border-gray-100 dark:border-darkborder shadow-xl w-full max-w-4xl p-6 sm:p-8 flex flex-col h-[85vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-darkborder/50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-glow">
              <MdElectricBolt size={22} />
            </div>
            <div>
              <h1 className="text-lg font-black text-gray-900 dark:text-white tracking-tight uppercase">
                Privacy Policy
              </h1>
              <p className="text-[9px] text-gray-400 font-semibold tracking-wider">
                LAST REVISED: JULY 2026
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 dark:border-darkborder rounded-xl text-xs font-bold text-gray-500 hover:text-primary-500 hover:border-primary-500/30 transition-colors cursor-pointer bg-gray-50 dark:bg-darkbg/50"
          >
            <MdArrowBack size={16} />
            <span>Back</span>
          </button>
        </div>

        {/* Legal Text Area */}
        <div className="flex-1 overflow-y-auto py-6 pr-2 my-2 space-y-5 text-xs text-gray-600 dark:text-gray-400 font-semibold leading-relaxed border-b border-gray-100 dark:border-darkborder/50 custom-scrollbar">
          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">1. INFORMATION WE COLLECT</h3>
            <p className="mb-2">
              PowerGuard collects several types of information in order to provide real-time electrical analytics and theft warnings.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Contact Information:</strong> Name, email address, and phone number when registering.</li>
              <li><strong>Meter Identifiers:</strong> Consumer IDs, meter numbers, and MAC addresses associated with your hardware nodes.</li>
              <li><strong>Usage Data:</strong> Real-time voltage readings, current logs, wattage consumption, and anomaly timestamps.</li>
              <li><strong>System Cookies:</strong> Used strictly to manage authentication sessions and dark mode configurations.</li>
            </ul>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">2. HOW WE USE YOUR DATA</h3>
            <p>
              The collected information is used to present usage statistics, compile charts, predict billing thresholds, and trigger critical alert notifications. Anonymised telemetry logs are analyzed to train our AI model on electrical theft signatures.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">3. DATA SECURITY</h3>
            <p>
              We implement industry-standard encryption protocols (TLS 1.3 for data in transit and AES-256 for storage tables) to safeguard your usage data. Access is strictly audited, and mock databases are protected using security hashes.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">4. THIRD-PARTY SERVICES</h3>
            <p>
              PowerGuard does not sell, lease, or distribute your electricity consumption data or contact details to third-party advertising companies. Telemetries are strictly processed locally or forwarded to authorised research servers.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">5. USER RIGHTS & CONTROL</h3>
            <p>
              You have full access to inspect your telemetry logs, download reports, or clear settings. You can delete your account and erase all associated logs from our database at any time using the settings dashboard panel.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">6. DATA RETENTION</h3>
            <p>
              We retain consumption logs for a maximum period of 12 months for seasonal AI bill forecasting. Older logs are automatically compressed or deleted unless requested otherwise by the consumer.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">7. CHILDREN'S PRIVACY</h3>
            <p>
              Our monitoring platform is designed for home consumers and businesses. We do not knowingly collect or store any information from individuals under the age of 18.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">8. CHANGES TO THIS POLICY</h3>
            <p>
              We reserve the right to revise this Privacy Policy to reflect upgrades in smart meter hardware or changes in compliance laws. Key updates will be highlighted via portal logs.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">9. CONTACT INFORMATION</h3>
            <p>
              For concerns, data access requests, or privacy questions, please email our security officer at privacy@powerguard.com.
            </p>
          </section>
        </div>

        {/* Footer Close Button */}
        <div className="flex justify-end pt-4 flex-shrink-0">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer shadow-lg shadow-primary-500/20"
          >
            I Accept Policy
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;
