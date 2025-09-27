// src/app/api/tasks/route.js
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

/**
 * Simple in-memory tasks store.
 * Data resets whenever the server restarts.
 */
let tasks = [
  {
    id: "1",
    title: "Design landing page",
    description: "Create hero section and features list",
    assignees: ["Alice"],
    labels: ["design", "frontend"],
    dueDate: "2025-10-02",
    completed: false,
  },
  {
    id: "2",
    title: "Implement auth API",
    description: "Add login and register endpoints",
    assignees: ["Bob"],
    labels: ["backend"],
    dueDate: "2025-10-07",
    completed: false,
  },
];

// GET: Fetch all tasks
export async function GET() {
  console.log("API HIT /api/tasks");
  return NextResponse.json({ tasks });
}

// POST: Create a new task
export async function POST(req) {
  const body = await req.json();
  const newTask = {
    id: uuidv4(),
    title: body.title || "Untitled",
    description: body.description || "",
    assignees: body.assignees || [],
    labels: body.labels || [],
    dueDate: body.dueDate || null,
    completed: !!body.completed,
  };
  tasks.unshift(newTask);
  return NextResponse.json({ task: newTask }, { status: 201 });
}

// PUT: Update an existing task
export async function PUT(req) {
  const body = await req.json();
  const { id, updates } = body;
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  tasks[idx] = { ...tasks[idx], ...updates };
  return NextResponse.json({ task: tasks[idx] });
}

// DELETE: Remove a task by ID
export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  tasks = tasks.filter((t) => t.id !== id);
  return NextResponse.json({ ok: true });
}
