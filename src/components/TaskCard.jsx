"use client";
import React from "react";

export default function TaskCard({ task, onToggleComplete, onDelete }) {
  const cardStyle = {
    backgroundColor: "#fefefe", 
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "16px",
  };

  const leftStyle = {
    flex: 1,
  };

  const headerStyle = {
    margin: 0,
    fontWeight: 600,
    textDecoration: task.completed ? "line-through" : "none",
    color: task.completed ? "#94a3b8" : "#111827",
    fontSize: "16px",
  };

  const descriptionStyle = {
    fontSize: "14px",
    color: "#4b5563", 
    marginTop: "6px",
  };

  const labelContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "10px",
  };

  const labelStyle = {
    fontSize: "12px",
    padding: "3px 10px",
    borderRadius: "6px",
    backgroundColor: "#e0e7ff", 
    color: "#3730a3", 
    fontWeight: 500,
  };

  const metaStyle = {
    marginTop: "10px",
    fontSize: "12px",
    color: "#6b7280", 
  };

  const buttonContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginLeft: "16px",
  };

  const buttonStyle = {
    fontSize: "14px",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#4f46e5",
    color: "#fff",
    transition: "background-color 0.2s ease",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#ef4444", 
  };

  return (
    <div style={cardStyle}>
      <div style={leftStyle}>
        <h4 style={headerStyle}>{task.title}</h4>
        <p style={descriptionStyle}>{task.description}</p>
        <div style={labelContainerStyle}>
          {task.labels?.map((l) => (
            <span key={l} style={labelStyle}>
              {l}
            </span>
          ))}
        </div>
        <div style={metaStyle}>
          Due: {task.dueDate || "—"} • {task.assignees?.join(", ") || "Unassigned"}
        </div>
      </div>
      <div style={buttonContainerStyle}>
        <button
          onClick={() => onToggleComplete(task)}
          style={buttonStyle}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#4338ca"}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#4f46e5"}
        >
          {task.completed ? "Undo" : "Done"}
        </button>
        <button
          onClick={() => onDelete(task)}
          style={deleteButtonStyle}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#b91c1c"}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#ef4444"}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
