// src/components/TaskForm.jsx
"use client";
import React, { useState } from "react";

export default function TaskForm({ initial = {}, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial.title || "");
  const [description, setDescription] = useState(initial.description || "");
  const [assignees, setAssignees] = useState((initial.assignees || []).join(", "));
  const [labels, setLabels] = useState((initial.labels || []).join(", "));
  const [dueDate, setDueDate] = useState(initial.dueDate || "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const task = {
      title,
      description,
      assignees: assignees.split(",").map(s => s.trim()).filter(Boolean),
      labels: labels.split(",").map(s => s.trim()).filter(Boolean),
      dueDate,
    };
    try {
      await onSubmit(task);
    } finally {
      setLoading(false);
    }
  }

  // common styles
  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: 500,
    marginBottom: "4px",
  };

  const inputStyle = {
    width: "100%",
    marginTop: "4px",
    padding: "8px 12px",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    fontSize: "14px",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "80px",
  };

  const rowStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "12px",
  };

  const buttonRowStyle = {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  };

  const primaryButtonStyle = {
    backgroundColor: "#4f46e5", // indigo-600
    color: "#fff",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  };

  const secondaryButtonStyle = {
    padding: "8px 16px",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    background: "transparent",
    cursor: "pointer",
    fontSize: "14px",
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <div>
        <label style={labelStyle}>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={textareaStyle}
        />
      </div>

      <div style={rowStyle}>
        <div>
          <label style={labelStyle}>Assignees (comma separated)</label>
          <input
            value={assignees}
            onChange={(e) => setAssignees(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Labels (comma separated)</label>
          <input
            value={labels}
            onChange={(e) => setLabels(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Due date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={inputStyle}
          />
        </div>
      </div>

      <div style={buttonRowStyle}>
        <button disabled={loading} type="submit" style={primaryButtonStyle}>
          {loading ? "Saving..." : "Save"}
        </button>
        <button type="button" onClick={onCancel} style={secondaryButtonStyle}>
          Cancel
        </button>
      </div>
    </form>
  );
}
