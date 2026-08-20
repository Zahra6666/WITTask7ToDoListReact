import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
  category: "",
};

function TaskForm({ task, onSubmit, onClose, darkMode }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        priority: task.priority || "medium",
        dueDate: task.dueDate || "",
        category: task.category || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [task]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      dueDate: formData.dueDate,
      category: formData.category.trim(),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4C1208]/40 p-4 backdrop-blur-md">
      <div
        className={`max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-2xl transition-colors duration-300 sm:p-8 ${
          darkMode ? "bg-[#2A1418] text-[#E4CDDD]" : "bg-[#E4CDDD]"
        }`}
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p
              className={`text-sm font-bold uppercase tracking-widest ${
                darkMode ? "text-[#CA99AB]" : "text-[#893A49]"
              }`}
            >
              {task ? "Edit task" : "New task"}
            </p>

            <h2
              className={`mt-1 text-3xl font-black ${
                darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
              }`}
            >
              {task ? "Update your task" : "Add a task"}
            </h2>
          </div>

          <button
            onClick={onClose}
            className={`rounded-full px-3 py-1 text-2xl transition ${
              darkMode
                ? "text-[#CA99AB] hover:bg-[#893A49]/40"
                : "text-[#7B1D26] hover:bg-[#CA99AB]/40"
            }`}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="title"
              className={`mb-2 block text-sm font-bold ${
                darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
              }`}
            >
              Title *
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              required
              className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition ${
                darkMode
                  ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] placeholder:text-[#CA99AB]/60 focus:border-[#CA99AB]"
                  : "border-[#CA99AB] bg-white/70 text-[#4C1208] focus:border-[#7B1D26]"
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className={`mb-2 block text-sm font-bold ${
                darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
              }`}
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Add some details..."
              className={`w-full resize-none rounded-xl border-2 px-4 py-3 outline-none transition ${
                darkMode
                  ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] placeholder:text-[#CA99AB]/60 focus:border-[#CA99AB]"
                  : "border-[#CA99AB] bg-white/70 text-[#4C1208] focus:border-[#7B1D26]"
              }`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="priority"
                className={`mb-2 block text-sm font-bold ${
                  darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
                }`}
              >
                Priority
              </label>

              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition ${
                  darkMode
                    ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] focus:border-[#CA99AB]"
                    : "border-[#CA99AB] bg-white/70 text-[#4C1208] focus:border-[#7B1D26]"
                }`}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="dueDate"
                className={`mb-2 block text-sm font-bold ${
                  darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
                }`}
              >
                Due date
              </label>

              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition ${
                  darkMode
                    ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] focus:border-[#CA99AB]"
                    : "border-[#CA99AB] bg-white/70 text-[#4C1208] focus:border-[#7B1D26]"
                }`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="category"
              className={`mb-2 block text-sm font-bold ${
                darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
              }`}
            >
              Category
            </label>

            <input
              id="category"
              name="category"
              type="text"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. University, Personal, Work"
              className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition ${
                darkMode
                  ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] placeholder:text-[#CA99AB]/60 focus:border-[#CA99AB]"
                  : "border-[#CA99AB] bg-white/70 text-[#4C1208] focus:border-[#7B1D26]"
              }`}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 rounded-xl border-2 px-4 py-3 font-bold transition ${
                darkMode
                  ? "border-[#893A49] text-[#CA99AB] hover:bg-[#893A49]/30"
                  : "border-[#893A49] text-[#7B1D26] hover:bg-[#CA99AB]/30"
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#7B1D26] px-4 py-3 font-bold text-white transition hover:bg-[#4C1208] active:scale-95"
            >
              {task ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
