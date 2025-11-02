"use client";
import { useState, useEffect } from "react";
import TaskList from "../components/TaskList";
import EditTaskModal from "../components/EditTaskModal";
import Carousel from "../components/Carousel";
import {
  getAllTasks,
  getTasksByStatus,
  getOverdueTasks,
  completeTask,
  deleteTask,
} from "../services/taskService";

export default function Home() {
  const [filter, setFilter] = useState("ALL");
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      let data = [];
      if (filter === "ALL") {
        data = await getAllTasks();
      } else if (filter === "PENDING") {
        data = await getTasksByStatus("PENDING");
      } else if (filter === "COMPLETED") {
        data = await getTasksByStatus("COMPLETED");
      } else if (filter === "OVERDUE") {
        const allTasks = await getAllTasks();
        // Only pending tasks whose due date has passed
        data = allTasks.filter(
          (task) =>
            new Date(task.dueDate) < new Date() &&
            task.status !== "COMPLETED"
        );
      }
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const handleComplete = async (id) => {
    try {
      await completeTask(id);
      fetchTasks();
    } catch (err) {
      alert("Failed to complete task");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(id);
        fetchTasks();
      } catch (err) {
        alert("Failed to delete task");
      }
    }
  };

  const handleEdit = (task) => setEditingTask(task);
  const closeModal = () => setEditingTask(null);

  return (
    <div className="min-h-screen">
      {/* Full-width Carousel */}
      <Carousel />

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mt-6">
        {["ALL", "PENDING", "COMPLETED", "OVERDUE"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
              filter === cat
                ? "bg-indigo-600 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat.charAt(0) + cat.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Task List */}
      {loading ? (
        <p className="text-center text-gray-500 mt-6">Loading tasks...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onComplete={handleComplete}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

      {/* Edit Modal */}
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={closeModal}
          onUpdated={fetchTasks}
        />
      )}
    </div>
  );
}
