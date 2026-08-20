import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onEdit, onDelete, darkMode }) {
  if (tasks.length === 0) {
    return (
      <div
        className={`rounded-2xl border-2 border-dashed px-6 py-14 text-center ${
          darkMode ? "border-[#893A49]" : "border-[#CA99AB]"
        }`}
      >
        <div className="mb-3 text-4xl">📝</div>

        <h2
          className={`text-xl font-bold ${
            darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
          }`}
        >
          No tasks found
        </h2>

        <p
          className={`mt-2 text-sm ${
            darkMode ? "text-[#CA99AB]" : "text-[#893A49]"
          }`}
        >
          Try adding a task or changing your search.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`divide-y ${
        darkMode ? "divide-[#893A49]/50" : "divide-[#CA99AB]/50"
      }`}
    >
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          darkMode={darkMode}
        />
      ))}
    </div>
  );
}

export default TaskList;
