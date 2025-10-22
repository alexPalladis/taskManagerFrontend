import React from "react";
import "../styles/filterButtons.css";

function FilterButtons({ filterStatus, onFilterChange, taskCounts }) {
  const filters = [
    { value: "all", label: "All", emoji: "📋" },
    { value: "pending", label: "Pending", emoji: "📌" },
    { value: "in-progress", label: "In Progress", emoji: "🔄" },
    { value: "completed", label: "Completed", emoji: "✅" },
  ];

  return (
    <div className="filter-buttons-container">
      <h3>Filter by Status:</h3>
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`filter-button ${
              filterStatus === filter.value ? "active" : ""
            }`}
          >
            {filter.emoji} {filter.label}
            <span className="count">({taskCounts[filter.value]})</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterButtons;
