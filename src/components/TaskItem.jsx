function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-left" onClick={() => onToggle(task.id)}>
        <span className="checkbox">{task.completed ? "✅" : "⬜"}</span>
        <span className="task-text">{task.text}</span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        🗑️
      </button>
    </div>
  );
}

export default TaskItem;