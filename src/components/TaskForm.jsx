import React, { useState } from "react";
import "../styles/TaskForm.css";

function TaskForm({ onCreateTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      setError("Title is required!");
      return;
    }

    setIsSubmitting(true);
    setError("");

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      status: status,
    };

    const result = await onCreateTask(taskData);

    if (result.success) {
      // Clear form
      setTitle("");
      setDescription("");
      setStatus("pending");
      setError("");
    } else {
      setError(result.message || "Failed to create task");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="task-form-container">
      <h2>➕ Add New Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title..."
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description (optional)..."
            rows="3"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={isSubmitting}
          >
            <option value="pending">📌 Pending</option>
            <option value="in-progress">🔄 In Progress</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>

        {error && <div className="form-error">{error}</div>}

        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? "⏳ Creating..." : "➕ Add Task"}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
