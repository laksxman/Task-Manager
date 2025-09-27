// src/components/TaskList.jsx
"use client";
import React from "react";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks = [], groupBy = "person", onUpdate, onDelete, onRefresh }) {
  // group tasks
  let grouped = {};
  if (groupBy === "person") {
    tasks.forEach((t) => {
      if (!t.assignees || t.assignees.length === 0) {
        grouped["Unassigned"] = grouped["Unassigned"] || [];
        grouped["Unassigned"].push(t);
      } else {
        t.assignees.forEach((a) => {
          grouped[a] = grouped[a] || [];
          grouped[a].push(t);
        });
      }
    });
  } else {
    tasks.forEach((t) => {
      if (!t.labels || t.labels.length === 0) {
        grouped["No Label"] = grouped["No Label"] || [];
        grouped["No Label"].push(t);
      } else {
        t.labels.forEach((l) => {
          grouped[l] = grouped[l] || [];
          grouped[l].push(t);
        });
      }
    });
  }

  const toggleComplete = async (task) => {
    await onUpdate(task.id, { completed: !task.completed });
  };

  const deleteTask = async (task) => {
    if (!confirm("Delete this task?")) return;
    await onDelete(task.id);
  };

  // styles
  const containerStyle = {
    display: "grid",
    gap: "24px",
  };

  const emptyStyle = {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    textAlign: "center",
  };

  const sectionStyle = {
    backgroundColor: "#fff",
    padding: "16px",
    borderRadius: "8px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "12px",
  };

  const groupTitleStyle = {
    fontWeight: 600,
    margin: 0,
  };

  const groupCountStyle = {
    fontSize: "14px",
    color: "#64748b", // slate-500
    marginLeft: "6px",
  };

  const refreshButtonStyle = {
    fontSize: "14px",
    padding: "6px 12px",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    background: "transparent",
    cursor: "pointer",
  };

  const gridStyle = {
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "1fr 1fr", // 2-column layout
  };

  return (
    <div style={containerStyle}>
      {Object.keys(grouped).length === 0 && <div style={emptyStyle}>No tasks</div>}

      {Object.entries(grouped).map(([group, items]) => (
        <section key={group} style={sectionStyle}>
          <div style={headerStyle}>
            <h3 style={groupTitleStyle}>
              {group} <span style={groupCountStyle}>({items.length})</span>
            </h3>
            <button onClick={() => onRefresh?.()} style={refreshButtonStyle}>
              Refresh
            </button>
          </div>
          <div style={gridStyle}>
            {items.map((t) => (
              <TaskCard
                key={t.id}
                task={t}
                onToggleComplete={toggleComplete}
                onDelete={deleteTask}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
