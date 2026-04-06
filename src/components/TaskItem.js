import "../styles/taskitem.css";

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <button className="task-check" onClick={onToggle} aria-label="Toggle complete">
        {task.completed ? "✓" : ""}
      </button>
      <div className="task-body" onClick={onEdit}>
        <span className="task-title">{task.title}</span>
        {task.description && <span className="task-desc">{task.description}</span>}
      </div>
      <div className="task-actions">
        <button className="task-edit" onClick={onEdit} title="Edit">✎</button>
        <button className="task-delete" onClick={onDelete} title="Delete">✕</button>
      </div>
    </li>
  );
}
