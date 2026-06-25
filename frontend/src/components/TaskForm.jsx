import { useState } from "react";

function TaskForm({ onSubmit, editTask, onCancel }) {
  const [form, setForm] = useState({
    title: editTask?.title || "",
    description: editTask?.description || "",
    priority: editTask?.priority || "Medium",
    dueDate: editTask?.dueDate ? editTask.dueDate.slice(0, 10) : ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.dueDate) {
      alert("Title and due date are required");
      return;
    }

    onSubmit(form);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <select
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        type="date"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
      />

      <button>{editTask ? "Update Task" : "Add Task"}</button>

      {editTask && (
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default TaskForm;