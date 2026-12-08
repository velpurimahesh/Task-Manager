import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, hasAnyTasks, onUpdate, onDelete }) {
  if (tasks.length === 0) {
    return (
      <p className="empty">
        {hasAnyTasks
          ? "No tasks match these filters. Try a different filter or search."
          : "No tasks yet. Add your first task above."}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}
