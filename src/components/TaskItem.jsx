import { useEffect, useRef, useState } from "react";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const startEdit = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setEditing(true);
  };

  const save = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    onUpdate(task.id, { title: trimmed, priority: draftPriority });
    setEditing(false);
  };

  const cancel = () => setEditing(false);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") cancel();
  };

  if (editing) {
    return (
      <li className={`task priority-${draftPriority} editing`}>
        <input
          ref={inputRef}
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Edit task title"
          maxLength={120}
        />
        <select
          value={draftPriority}
          onChange={(e) => setDraftPriority(e.target.value)}
          aria-label="Edit priority"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <div className="actions">
          <button className="btn-primary" onClick={save} disabled={!draftTitle.trim()}>
            Save
          </button>
          <button className="btn-ghost" onClick={cancel}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`task priority-${task.priority} ${task.completed ? "done" : ""}`}>
      <label className="check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onUpdate(task.id, { completed: !task.completed })}
        />
        <span className="title">{task.title}</span>
      </label>
      <span className="badge">{task.priority}</span>
      <div className="actions">
        <button className="btn-ghost" onClick={startEdit} aria-label={`Edit ${task.title}`}>
          Edit
        </button>
        <button
          className="btn-ghost danger"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
