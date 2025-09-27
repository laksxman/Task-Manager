// src/context/TaskContext.js
"use client";
import React, { createContext, useContext } from "react";
import useTasks from "../hooks/useTasks";

const TaskCtx = createContext(null);

export function TaskProvider({ children }) {
  const tasksApi = useTasks();
  return <TaskCtx.Provider value={tasksApi}>{children}</TaskCtx.Provider>;
}

export function useTaskContext() {
  return useContext(TaskCtx);
}
