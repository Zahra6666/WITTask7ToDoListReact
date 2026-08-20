function ProgressBar({ completed, total, progress, darkMode }) {
  return (
    <div className="mb-7">
      <div className="mb-2 flex items-center justify-between text-sm font-semibold">
        <span className={darkMode ? "text-[#CA99AB]" : "text-[#7B1D26]"}>
          Progress
        </span>

        <span className={darkMode ? "text-[#E4CDDD]" : "text-[#893A49]"}>
          {completed} / {total} completed
        </span>
      </div>

      <div
        className={`h-3 overflow-hidden rounded-full ${
          darkMode ? "bg-[#893A49]/40" : "bg-[#CA99AB]/40"
        }`}
      >
        <div
          className="h-full rounded-full bg-[#7B1D26] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p
        className={`mt-2 text-right text-xs font-bold ${
          darkMode ? "text-[#CA99AB]" : "text-[#893A49]"
        }`}
      >
        {progress}%
      </p>
    </div>
  );
}

export default ProgressBar;
