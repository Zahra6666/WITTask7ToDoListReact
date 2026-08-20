function TaskItem({ task, onToggle, onEdit, onDelete, darkMode }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const taskDate = task.dueDate ? new Date(`${task.dueDate}T00:00:00`) : null;

  const isOverdue = taskDate && taskDate < today && !task.completed;

  const priorityStyles = {
    high: "bg-[#7B1D26] text-white",
    medium: "bg-[#CA99AB] text-[#4C1208]",
    low: darkMode
      ? "bg-[#893A49] text-[#E4CDDD]"
      : "bg-[#E4CDDD] text-[#7B1D26]",
  };

  return (
    <article
      className={`group flex flex-col gap-4 py-5 transition sm:flex-row sm:items-center ${
        isOverdue
          ? darkMode
            ? "rounded-2xl bg-[#CA99AB]/10 px-4"
            : "rounded-2xl bg-[#7B1D26]/10 px-4"
          : ""
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
          task.completed
            ? "border-[#7B1D26] bg-[#7B1D26] text-white"
            : darkMode
              ? "border-[#CA99AB] hover:bg-[#893A49]/40"
              : "border-[#893A49] hover:bg-[#CA99AB]/40"
        }`}
      >
        {task.completed && "✓"}
      </button>

      <div className="min-w-0 flex-1">
        <h3
          className={`text-lg font-bold ${
            task.completed
              ? darkMode
                ? "text-[#CA99AB]/50 line-through"
                : "text-[#893A49]/50 line-through"
              : darkMode
                ? "text-[#E4CDDD]"
                : "text-[#4C1208]"
          }`}
        >
          {task.title}
        </h3>

        {task.description && (
          <p
            className={`mt-1 text-sm ${
              task.completed
                ? darkMode
                  ? "text-[#CA99AB]/40 line-through"
                  : "text-[#893A49]/40 line-through"
                : darkMode
                  ? "text-[#CA99AB]/80"
                  : "text-[#893A49]/80"
            }`}
          >
            {task.description}
          </p>
        )}

        {task.category && (
          <span
            className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
              darkMode
                ? "bg-[#893A49] text-[#E4CDDD]"
                : "bg-[#E4CDDD] text-[#893A49]"
            }`}
          >
            {task.category}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>

        {isOverdue && (
          <span className="rounded-full bg-[#4C1208] px-3 py-1 text-xs font-bold uppercase text-white">
            Overdue
          </span>
        )}

        {task.dueDate && (
          <span
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              darkMode
                ? "bg-[#893A49] text-[#E4CDDD]"
                : "bg-[#E4CDDD] text-[#7B1D26]"
            }`}
          >
            📅 {task.dueDate}
          </span>
        )}

        <button
          onClick={() => onEdit(task)}
          className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
            darkMode
              ? "text-[#CA99AB] hover:bg-[#893A49]/30"
              : "text-[#7B1D26] hover:bg-[#CA99AB]/30"
          }`}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
            darkMode
              ? "text-[#E4CDDD] hover:bg-[#893A49]/30"
              : "text-[#4C1208] hover:bg-[#CA99AB]/30"
          }`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
