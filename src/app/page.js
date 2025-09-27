"use client";
import React, { useState } from "react";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const addTask = async (task) => {
    task.id = Date.now();
    setTasks([...tasks, task]);
    setShowForm(false);
  };

  const updateTask = async (id, updatedFields) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedFields } : t));
  };

  const deleteTask = async (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const containerStyle = {
    padding: "32px",
    maxWidth: "1000px",
    margin: "0 auto",
    fontFamily: "'Inter', sans-serif",
  };

  const headerStyle = {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "24px",
    color: "#111827", // dark slate
    textAlign: "center",
  };

  const addButtonStyle = {
    display: "block",
    margin: "0 auto 24px auto",
    padding: "12px 24px",
    backgroundColor: "#4f46e5", // indigo
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    transition: "background-color 0.2s, transform 0.1s",
  };

  const addButtonHover = {
    backgroundColor: "#4338ca",
    transform: "scale(1.03)",
  };

  const formWrapperStyle = {
    marginBottom: "32px",
    backgroundColor: "#f9fafb", // light gray
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Task Manager</h1>

      {showForm && (
        <div style={formWrapperStyle}>
          <TaskForm
            onSubmit={addTask}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <button
        onClick={() => setShowForm(true)}
        style={addButtonStyle}
        onMouseEnter={(e) => Object.assign(e.target.style, addButtonHover)}
        onMouseLeave={(e) =>
          Object.assign(e.target.style, { backgroundColor: "#4f46e5", transform: "scale(1)" })
        }
      >
        + Add Task
      </button>

      <TaskList
        tasks={tasks}
        onUpdate={updateTask}
        onDelete={deleteTask}
        onRefresh={() => setTasks([...tasks])}
      />
    </div>
  );
}
