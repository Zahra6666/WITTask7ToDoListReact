function TaskControls({ sortBy, onSortChange, onAddTask, darkMode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <label
          htmlFor="sort"
          className={
            darkMode
              ? "text-sm font-bold text-[#E4CDDD]"
              : "text-sm font-bold text-[#4C1208]"
          }
        >
          Sort:
        </label>

        <select
          id="sort"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          className={`rounded-xl border px-3 py-2 text-sm font-medium outline-none ${
            darkMode
              ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] focus:border-[#CA99AB]"
              : "border-[#CA99AB] bg-white text-[#7B1D26] focus:border-[#7B1D26]"
          }`}
        >
          <option value="default">Default</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due date</option>
        </select>
      </div>

      <button
        onClick={onAddTask}
        className="rounded-xl bg-[#4C1208] px-5 py-3 font-bold text-white shadow-md transition hover:bg-[#7B1D26] active:scale-95"
      >
        + Add Task
      </button>
    </div>
  );
}

export default TaskControls;
