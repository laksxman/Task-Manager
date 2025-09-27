// src/app/tasks/page.js
"use client";
import { useState } from "react";
import TaskList from "../../components/TaskList";
import TaskForm from "../../components/TaskForm";
import GroupByTabs from "../../components/GroupByTabs";
import useTasks from "../../hooks/useTasks";

export default function TasksPage() {
  const { tasks, createTask, updateTask, removeTask, refresh } = useTasks();
  const [groupBy, setGroupBy] = useState("person"); // 'person' or 'label'
  const [showForm, setShowForm] = useState(false);

  // styles
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: 600,
    margin: 0,
  };

  const actionsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const buttonStyle = {
    backgroundColor: "#4f46e5", // indigo-600
    color: "#fff",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  };

  const formWrapperStyle = {
    backgroundColor: "#fff",
    padding: "16px",
    borderRadius: "8px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>Tasks</h2>
        <div style={actionsStyle}>
          <GroupByTabs value={groupBy} onChange={setGroupBy} />
          <button
            onClick={() => setShowForm((s) => !s)}
            style={buttonStyle}
          >
            {showForm ? "Close" : "New Task"}
          </button>
        </div>
      </div>

      {showForm && (
        <div style={formWrapperStyle}>
          <TaskForm
            onSubmit={async (task) => {
              await createTask(task);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <TaskList
        tasks={tasks}
        groupBy={groupBy}
        onUpdate={updateTask}
        onDelete={removeTask}
        onRefresh={refresh}
      />
    </div>
  );
}
