import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdElectricBolt, MdArrowBack } from 'react-icons/md';

const TermsConditions = () => {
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
                Terms of Service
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
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">1. INTRODUCTION</h3>
            <p>
              Welcome to PowerGuard. These Terms of Service govern your use of the PowerGuard IoT electricity monitoring web portal and all associated hardware terminals. By accessing our services, registering an account, or connecting meters, you agree to comply with and be bound by these Terms.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">2. USER RESPONSIBILITIES</h3>
            <p>
              As a registered consumer, you are responsible for maintaining the confidentiality of your credentials. You agree that all registration data (Name, Consumer ID, Phone, Meter Serial Number) provided is accurate and authentic. You accept full liability for all actions occurring under your account profile.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">3. ACCEPTABLE USE</h3>
            <p>
              You agree not to bypass, deactivate, or modify the smart meter firmware node or attempt any unauthorised injection of telemetry logs. You shall not probe, scan, or test the vulnerabilities of the PowerGuard web application or reverse-engineer its software stacks.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">4. ELECTRICITY MONITORING DISCLAIMER</h3>
            <p>
              PowerGuard provides energy telemetries (Voltage, Current, Power factor, and Wattage loads) for informational and domestic audit purposes only. It is not a utility billing software and should not be used as official billing evidence to settle disputes with utility distributors.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">5. DEMO VERSION NOTICE</h3>
            <p>
              This is a final year college project demo version. All integrations, notifications, and alert broadcasts are simulated on the frontend using browser local state. Real remote relays and network switches are simulated only.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">6. PRIVACY COMMITMENT</h3>
            <p>
              We value your data privacy. Your personal information, consumer account data, and electrical usage telemetries are governed under our Privacy Policy, which is incorporated into these terms. Please review it carefully.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">7. INTELLECTUAL PROPERTY</h3>
            <p>
              All software resources, icons, dashboard UI designs, layout systems, logos, and custom icons are the exclusive intellectual property of the PowerGuard developer team.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">8. LIMITATION OF LIABILITY</h3>
            <p>
              In no event shall the developer team, sponsors, or college project guides be liable for any direct, indirect, incidental, or consequential damages resulting from the remote switch toggle, simulated cutoffs, or faulty voltage readings.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">9. TERMINATION</h3>
            <p>
              We reserve the right to suspend or terminate your portal access at any time for violation of firmware security boundaries, acceptable use guidelines, or system tampering.
            </p>
          </section>

          <section>
            <h3 className="font-black text-sm text-gray-900 dark:text-white mb-2">10. CONTACT INFORMATION</h3>
            <p>
              For general inquiries, compliance notices, or feedback regarding the system terms, please reach out via email to support@powerguard.com.
            </p>
          </section>
        </div>

        {/* Footer Accept Button */}
        <div className="flex justify-end pt-4 flex-shrink-0">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer shadow-lg shadow-primary-500/20"
          >
            I Accept Terms
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default TermsConditions;
