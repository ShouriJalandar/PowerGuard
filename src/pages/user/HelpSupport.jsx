import { useState } from 'react';
import { faqData } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { MdSearch, MdChevronRight, MdMail, MdPhone, MdInfo, MdSupportAgent } from 'react-icons/md';

const FAQItem = ({ q, a, isOpen, onClick }) => (
  <div className="border-b border-gray-100 dark:border-darkborder last:border-b-0 py-3">
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between text-left focus:outline-none py-1 group"
    >
      <span className="text-xs font-bold text-gray-700 dark:text-gray-200 group-hover:text-primary-500 transition-colors">
        {q}
      </span>
      <motion.div
        animate={{ rotate: isOpen ? 90 : 0 }}
        transition={{ duration: 0.2 }}
        className="text-gray-400 dark:text-gray-500"
      >
        <MdChevronRight size={18} />
      </motion.div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold leading-relaxed mt-2 pl-1 pr-4">
            {a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const HelpSupport = () => {
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState(null);

  const filteredFaqs = faqData.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          Help & Customer Support
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Access FAQs or contact the PowerGuard support hotline
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: FAQs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-2">
              <MdSupportAgent className="text-primary-500" size={20} />
              <span>Frequently Asked Questions</span>
            </h3>

            {/* FAQ Search */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search FAQs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white border border-gray-200 dark:border-darkborder rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
              />
              <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>

            <div className="divide-y divide-gray-100 dark:divide-darkborder/50">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq) => (
                  <FAQItem
                    key={faq.id}
                    q={faq.q}
                    a={faq.a}
                    isOpen={openId === faq.id}
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  />
                ))
              ) : (
                <p className="text-xs text-gray-400 dark:text-gray-500 text-center font-bold py-6">
                  No FAQs matching your search query.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Contact & About */}
        <div className="space-y-6">
          {/* Contact Details */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50">
              Contact Support
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-950/20 text-primary-500 rounded-xl">
                  <MdMail size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Email Hotline</span>
                  <a href="mailto:support@powerguard.com" className="text-xs font-bold text-gray-700 dark:text-gray-200 hover:underline">
                    support@powerguard.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-gray-100 dark:border-darkborder/50 pt-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/20 text-success rounded-xl">
                  <MdPhone size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Toll Free Phone</span>
                  <a href="tel:18001234567" className="text-xs font-bold text-gray-700 dark:text-gray-200 hover:underline">
                    1800-123-4567
                  </a>
                </div>
              </div>

              <p className="text-[9px] text-gray-400 dark:text-gray-600 font-semibold leading-relaxed mt-4 italic">
                Hotline support is available Mon-Fri 9:00 AM - 6:00 PM IST.
              </p>
            </div>
          </div>

          {/* About System */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
            <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-1.5">
              <MdInfo className="text-primary-500" size={16} />
              <span>About Platform</span>
            </h3>

            <div className="space-y-2 text-[10px] font-bold text-gray-500">
              <div className="flex justify-between">
                <span className="text-gray-400">Application</span>
                <span className="text-gray-700 dark:text-gray-300">PowerGuard Portal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">System Version</span>
                <span className="text-gray-700 dark:text-gray-300">1.0.0 (Stable)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Firmware Node</span>
                <span className="text-gray-700 dark:text-gray-300">v2.1.3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Developer Team</span>
                <span className="text-gray-700 dark:text-gray-300">Major Project Group</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;
