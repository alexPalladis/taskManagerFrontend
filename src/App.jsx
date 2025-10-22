import React, { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";
import SearchBar from "./components/SearchBar";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Apply filters whenever tasks, filterStatus, or searchQuery changes
  useEffect(() => {
    let result = tasks;

    // Filter by status
    if (filterStatus !== "all") {
      result = result.filter((task) => task.status === filterStatus);
    }

    // Filter by search query (title or description)
    if (searchQuery.trim() !== "") {
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (task.description &&
            task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredTasks(result);
  }, [tasks, filterStatus, searchQuery]);

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/tasks`);
      const data = await response.json();

      if (data.success) {
        setTasks(data.data);
      } else {
        setError("Failed to fetch tasks");
      }
    } catch (err) {
      setError("Error connecting to server. Make sure backend is running!!!");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Create new task
  const createTask = async (taskData) => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      const data = await response.json();

      if (data.success) {
        setTasks([...tasks, data.data]);
        return { success: true };
      } else {
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error("Create error:", err);
      return { success: false, message: "Error creating task" };
    }
  };

  // Update task
  const updateTask = async (id, updates) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      const data = await response.json();

      if (data.success) {
        setTasks(tasks.map((task) => (task.id === id ? data.data : task)));
        return { success: true };
      } else {
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error("Update error:", err);
      return { success: false, message: "Error updating task" };
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        setTasks(tasks.filter((task) => task.id !== id));
        return { success: true };
      } else {
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error("Delete error:", err);
      return { success: false, message: "Error deleting task" };
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📋 Task Management System</h1>
        <p>Manage your tasks...</p>
      </header>

      <div className="container">
        {/* Task Form */}
        <TaskForm onCreateTask={createTask} />

        {/* Search Bar */}
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Filter Buttons */}
        <FilterButtons
          filterStatus={filterStatus}
          onFilterChange={setFilterStatus}
          taskCounts={{
            all: tasks.length,
            pending: tasks.filter((t) => t.status === "pending").length,
            "in-progress": tasks.filter((t) => t.status === "in-progress")
              .length,
            completed: tasks.filter((t) => t.status === "completed").length,
          }}
        />

        {/* Loading State */}
        {loading && (
          <div className="loading">
            <p>⏳ Loading tasks...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
            <button onClick={fetchTasks}>Retry</button>
          </div>
        )}

        {/* Task List */}
        {!loading && !error && (
          <TaskList
            tasks={filteredTasks}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        )}

        {/* Empty State */}
        {!loading && !error && filteredTasks.length === 0 && (
          <div className="empty-state">
            <p>📭 No tasks found</p>
            {(filterStatus !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  setFilterStatus("all");
                  setSearchQuery("");
                }}
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
