import React, { useState } from "react";
import "../styles/TaskItem.css";

function TaskItem({ task, onUpdateTask, onDeleteTask }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(
    task.description || ""
  );

  const statusEmojis = {
    pending: "📌",
    "in-progress": "🔄",
    completed: "✅",
  };

  const statusLabels = {
    pending: "Pending",
    "in-progress": "In Progress",
    completed: "Completed",
  };

  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true);
    await onUpdateTask(task.id, { status: newStatus });
    setIsUpdating(false);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setIsDeleting(true);
      await onDeleteTask(task.id);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) {
      alert("Title cannot be empty!");
      return;
    }

    setIsUpdating(true);
    const result = await onUpdateTask(task.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
    });

    if (result.success) {
      setIsEditing(false);
    }
    setIsUpdating(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("el-GR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={`task-item ${task.status} ${isDeleting ? "deleting" : ""}`}>
      <div className="task-header">
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-title-input"
            placeholder="Task title..."
            disabled={isUpdating}
          />
        ) : (
          <h3>{task.title}</h3>
        )}
        <span className={`status-badge ${task.status}`}>
          {statusEmojis[task.status]} {statusLabels[task.status]}
        </span>
      </div>

      {isEditing ? (
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="edit-description-input"
          placeholder="Task description (optional)..."
          rows="3"
          disabled={isUpdating}
        />
      ) : (
        task.description && (
          <p className="task-description">{task.description}</p>
        )
      )}

      <div className="task-meta">
        <small>Created: {formatDate(task.createdAt)}</small>
        {task.updatedAt && (
          <small> • Updated: {formatDate(task.updatedAt)}</small>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <div className="edit-actions">
            <button
              onClick={handleSaveEdit}
              disabled={isUpdating}
              className="save-button"
            >
              {isUpdating ? "⏳ Saving..." : "✅ Save"}
            </button>
            <button
              onClick={handleCancelEdit}
              disabled={isUpdating}
              className="cancel-button"
            >
              ✕ Cancel
            </button>
          </div>
        ) : (
          <>
            <div className="status-buttons">
              <button
                onClick={() => handleStatusChange("pending")}
                disabled={task.status === "pending" || isUpdating}
                className={task.status === "pending" ? "active" : ""}
                title="Mark as Pending"
              >
                📌 Pending
              </button>
              <button
                onClick={() => handleStatusChange("in-progress")}
                disabled={task.status === "in-progress" || isUpdating}
                className={task.status === "in-progress" ? "active" : ""}
                title="Mark as In Progress"
              >
                🔄 In Progress
              </button>
              <button
                onClick={() => handleStatusChange("completed")}
                disabled={task.status === "completed" || isUpdating}
                className={task.status === "completed" ? "active" : ""}
                title="Mark as Completed"
              >
                ✅ Completed
              </button>
            </div>

            <div className="action-buttons">
              <button
                onClick={handleEdit}
                className="edit-button"
                title="Edit Task"
              >
                ✏️ Edit
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="delete-button"
                title="Delete Task"
              >
                {isDeleting ? "⏳" : "🗑️"} Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;
