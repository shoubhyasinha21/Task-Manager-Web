function TaskCard({ task, onDelete, onToggle, onEdit }) {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p>{task.description}</p>

      <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>

      <div className="task-actions">
        <button onClick={() => onToggle(task._id)}>
          {task.completed ? "Pending" : "Complete"}
        </button>

        <button onClick={() => onEdit(task)}>Edit</button>

        <button className="delete-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;