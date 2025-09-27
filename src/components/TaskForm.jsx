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

  // --- Styles ---
  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "24px",
    borderRadius: "12px",
    backgroundColor: "#f9fafb",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    width: "100%",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "6px",
    color: "#374151",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    backgroundColor: "#ffffff",
    boxSizing: "border-box",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "90px",
    resize: "vertical",
  };

  // Grid for row inputs (assignees, labels, due date)
  const rowStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "12px",
  };

  const buttonRowStyle = {
    display: "flex",
    gap: "12px",
    marginTop: "12px",
    flexWrap: "wrap",
  };

  const primaryButtonStyle = {
    flex: "1",
    backgroundColor: "#4f46e5",
    color: "#ffffff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.2s ease",
  };

  const secondaryButtonStyle = {
    flex: "1",
    padding: "10px 20px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    backgroundColor: "#f3f4f6",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.2s ease",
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
          <label style={labelStyle}>Assignees</label>
          <input
            value={assignees}
            onChange={(e) => setAssignees(e.target.value)}
            style={inputStyle}
            placeholder="Comma separated"
          />
        </div>
        <div>
          <label style={labelStyle}>Labels</label>
          <input
            value={labels}
            onChange={(e) => setLabels(e.target.value)}
            style={inputStyle}
            placeholder="Comma separated"
          />
        </div>
        <div>
          <label style={labelStyle}>Due Date</label>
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
