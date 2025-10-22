import React from "react";
import TaskItem from "./TaskItem";
import "../styles/TaskList.css";

function TaskList({ tasks, onUpdateTask, onDeleteTask }) {
  return (
    <div className="task-list-container">
      <h2>📝 Your Tasks ({tasks.length})</h2>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;
