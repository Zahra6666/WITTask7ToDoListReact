import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProgressBar from "./components/ProgressBar";
import TaskControls from "./components/TaskControls";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

const STORAGE_KEY = "todo-react-tasks";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const completedTasks = tasks.filter((task) => task.completed).length;

  const progress =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

  const filteredAndSortedTasks = useMemo(() => {
    let result = tasks.filter((task) => {
      const search = searchTerm.toLowerCase();

      return (
        task.title.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search)
      );
    });

    if (sortBy === "priority") {
      const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3,
      };

      result.sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
      );
    }

    if (sortBy === "dueDate") {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    }

    return result;
  }, [tasks, searchTerm, sortBy]);

  function handleSearch(value) {
    setSearchTerm(value);
  }

  function handleAddTask(taskData) {
    const newTask = {
      id: crypto.randomUUID(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setIsFormOpen(false);
  }

  function handleUpdateTask(taskData) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === editingTask.id
          ? {
              ...task,
              ...taskData,
            }
          : task,
      ),
    );

    setEditingTask(null);
    setIsFormOpen(false);
  }

  function handleDeleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  function handleToggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    );
  }

  function handleEditTask(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function handleOpenAddForm() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setEditingTask(null);
    setIsFormOpen(false);
  }

  return (
    <main
      className={`min-h-screen px-4 py-8 transition-colors duration-300 sm:px-8 ${
        darkMode ? "bg-[#1A0B0D] text-[#E4CDDD]" : "bg-[#E4CDDD] text-[#4C1208]"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* DARK MODE BUTTON */}
        <div className="mb-5 flex justify-end">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full bg-[#7B1D26] px-4 py-2 font-bold text-white shadow-md transition hover:bg-[#4C1208] active:scale-95"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <Header darkMode={darkMode} />

        <section
          className={`mt-8 rounded-3xl p-5 shadow-xl backdrop-blur-sm transition-colors duration-300 sm:p-8 ${
            darkMode ? "bg-[#2A1418]" : "bg-white/70"
          }`}
        >
          <SearchBar
            searchTerm={searchTerm}
            onSearch={handleSearch}
            darkMode={darkMode}
          />

          <ProgressBar
            completed={completedTasks}
            total={tasks.length}
            progress={progress}
            darkMode={darkMode}
          />

          <TaskControls
            sortBy={sortBy}
            onSortChange={setSortBy}
            onAddTask={handleOpenAddForm}
            darkMode={darkMode}
          />

          <TaskList
            tasks={filteredAndSortedTasks}
            onToggle={handleToggleTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            darkMode={darkMode}
          />
        </section>
      </div>

      {isFormOpen && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          onClose={handleCloseForm}
          darkMode={darkMode}
        />
      )}
    </main>
  );
}

export default App;
