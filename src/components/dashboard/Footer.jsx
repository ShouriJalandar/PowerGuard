import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-6 px-6 border-t border-gray-100 dark:border-darkborder bg-white dark:bg-darkcard/50 transition-colors duration-300 text-center md:flex md:items-center md:justify-between">
      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
        Version 1.0 · © 2026 PowerGuard. All rights reserved.
      </p>
      
      <div className="flex items-center justify-center gap-4 mt-2 md:mt-0 text-xs font-semibold text-gray-500 dark:text-gray-400">
        <Link to="/terms" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
          Terms & Conditions
        </Link>
        <span className="text-gray-300 dark:text-gray-600">•</span>
        <Link to="/privacy-policy" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
          Privacy Policy
        </Link>
        <span className="text-gray-300 dark:text-gray-600">•</span>
        <Link to="/user/help-support" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
          Support
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
