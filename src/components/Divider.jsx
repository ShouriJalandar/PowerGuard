const Divider = ({ text = 'or' }) => (
  <div className="flex items-center gap-3 my-2">
    <div className="divider-line" />
    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-widest whitespace-nowrap">
      {text}
    </span>
    <div className="divider-line" />
  </div>
);

export default Divider;
