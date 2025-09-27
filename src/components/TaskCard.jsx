// src/components/TaskCard.jsx
"use client";
import React from "react";

export default function TaskCard({ task, onToggleComplete, onDelete }) {
  const cardStyle = {
    backgroundColor: "#fff",
    padding: "16px",
    borderRadius: "8px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    border: "1px solid #e2e8f0", // light gray border
    marginBottom: "12px",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
  };

  const titleStyle = {
    fontWeight: 600,
    textDecoration: task.completed ? "line-through" : "none",
    color: task.completed ? "#94a3b8" : "#000", // slate-400 if completed
    margin: 0,
  };

  const descriptionStyle = {
    fontSize: "14px",
    color: "#475569", // slate-600
    marginTop: "4px",
  };

  const labelContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "8px",
  };

  const labelStyle = {
    fontSize: "12px",
    padding: "2px 8px",
    borderRadius: "4px",
    backgroundColor: "#f1f5f9", // slate-100
  };

  const metaStyle = {
    marginTop: "8px",
    fontSize: "12px",
    color: "#64748b", // slate-500
  };

  const buttonContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginLeft: "16px",
  };

  const buttonStyle = {
    fontSize: "14px",
    padding: "6px 12px",
    border: "1px solid #e2e8f0",
    borderRadius: "4px",
    backgroundColor: "transparent",
    cursor: "pointer",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    color: "#dc2626", // red-600
  };

  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        <div>
          <h4 style={titleStyle}>{task.title}</h4>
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
          <button onClick={() => onToggleComplete(task)} style={buttonStyle}>
            {task.completed ? "Undo" : "Done"}
          </button>
          <button onClick={() => onDelete(task)} style={deleteButtonStyle}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
