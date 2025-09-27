// src/app/tasks/[id]/page.js
"use client";
import { useEffect, useState } from "react";
import useTasks from "../../../hooks/useTasks";
import TaskForm from "../../../components/TaskForm";
import { useRouter } from "next/navigation";

export default function TaskDetail({ params }) {
  const { id } = params;
  const { tasks, updateTask } = useTasks();
  const router = useRouter();
  const [task, setTask] = useState(null);

  useEffect(() => {
    if (tasks) {
      const t = tasks.find((x) => x.id === id);
      setTask(t || null);
    }
  }, [tasks, id]);

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
  };

  const titleStyle = {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "16px",
  };

  if (!task) {
    return <div style={cardStyle}>Task not found.</div>;
  }

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>Edit Task</h3>
      <TaskForm
        initial={task}
        onSubmit={async (updated) => {
          await updateTask(task.id, updated);
          router.push("/tasks");
        }}
        onCancel={() => router.push("/tasks")}
      />
    </div>
  );
}
