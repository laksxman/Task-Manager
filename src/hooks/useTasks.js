"use client";
import { useEffect, useState, useCallback } from "react";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiBase = typeof window !== "undefined" ? window.location.origin : "";

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/tasks`);
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [apiBase]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (task) => {
    try {
      const res = await fetch(`${apiBase}/api/tasks`, {
        method: "POST",
        body: JSON.stringify(task),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error(`Failed to create task: ${res.status}`);
      const data = await res.json();
      await fetchTasks();
      return data.task;
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const res = await fetch(`${apiBase}/api/tasks`, {
        method: "PUT",
        body: JSON.stringify({ id, updates }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error(`Failed to update task: ${res.status}`);
      await fetchTasks();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const removeTask = async (id) => {
    try {
      const res = await fetch(`${apiBase}/api/tasks?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Failed to delete task: ${res.status}`);
      await fetchTasks();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    removeTask,
    refresh: fetchTasks,
  };
}
