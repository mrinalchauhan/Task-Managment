import React, { createContext, useState, useEffect } from "react";
import { getAllTasks, addTask as apiAddTask, completeTask as apiCompleteTask, getTasksByStatus as apiGetByStatus, getOverdueTasks as apiGetOverdue } from "../services/taskService";

export const TaskContext = createContext();

export default function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    try {
      const res = await getAllTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("loadAll error:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const addTask = async (task) => {
    await apiAddTask(task);
    await loadAll();
  };

  const markComplete = async (id) => {
    await apiCompleteTask(id);
    await loadAll();
  };

  const filterByStatus = async (status) => {
    if (!status || status === "ALL") return await loadAll();
    if (status === "OVERDUE") {
      try {
        const res = await apiGetOverdue();
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
      return;
    }
    try {
      const res = await apiGetByStatus(status);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, loadAll, addTask, markComplete, filterByStatus }}>
      {children}
    </TaskContext.Provider>
  );
}
