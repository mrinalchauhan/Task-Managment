const API_BASE = "http://localhost:8080/api/v1/tasks";

export const getAllTasks = async () => {
  const res = await fetch(API_BASE, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
};

export const getTaskById = async (id) => {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch task");
  return res.json();
};

export const addTask = async (task) => {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  if (!res.ok) throw new Error("Failed to add task");
  return res.json();
};

export const completeTask = async (id) => {
  const res = await fetch(`${API_BASE}/${id}/complete`, { method: "PUT" });
  if (!res.ok) throw new Error("Failed to complete task");
  return res.json();
};

export const updateTask = async (id, updatedTask) => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedTask),
  });
  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
};

export const deleteTask = async (id) => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.text(); // backend may not return JSON
};

export const getTasksByStatus = async (status) => {
  const res = await fetch(`${API_BASE}/status/${status}`);
  if (!res.ok) throw new Error("Failed to fetch tasks by status");
  return res.json();
};

export const getOverdueTasks = async () => {
  const res = await fetch(`${API_BASE}/overdue`);
  if (!res.ok) throw new Error("Failed to fetch overdue tasks");
  return res.json();
};
