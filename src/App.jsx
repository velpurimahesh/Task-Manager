import { useMemo, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [priorityFilter, setPriorityFilter] = useState("any"); // any | low | medium | high
  const [query, setQuery] = useState("");

  const addTask = ({ title, priority }) => {
    setTasks((prev) => [
      { id: crypto.randomUUID(), title, priority, completed: false, createdAt: Date.now() },
      ...prev,
    ]);
  };

  const updateTask = (id, changes) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));

  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const clearCompleted = () => setTasks((prev) => prev.filter((t) => !t.completed));

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks]
  );

  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (filter === "active" && t.completed) return false;
      if (filter === "completed" && !t.completed) return false;
      if (priorityFilter !== "any" && t.priority !== priorityFilter) return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tasks, filter, priorityFilter, query]);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Tasks</h1>
        <p className="summary">
          {counts.active} to do, {counts.completed} done
        </p>
      </header>

      <TaskForm onAdd={addTask} />

      <TaskFilter
        filter={filter}
        onFilterChange={setFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        query={query}
        onQueryChange={setQuery}
        counts={counts}
      />

      <TaskList
        tasks={visibleTasks}
        hasAnyTasks={tasks.length > 0}
        onUpdate={updateTask}
        onDelete={deleteTask}
      />

      {counts.completed > 0 && (
        <button className="btn-link" onClick={clearCompleted}>
          Clear {counts.completed} completed
        </button>
      )}
    </main>
  );
}
