"use client";
import React from "react";

export default function TaskList({ tasks, onComplete, onDelete, onEdit }) {
  if (tasks.length === 0)
    return <p className="text-center text-gray-500 mt-6">No tasks found.</p>;

  return (
    <div className="grid shadow-2xl md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 px-6">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition"
        >
          <h3 className="text-xl font-semibold text-indigo-700 mb-2">
            {task.title}
          </h3>
          <p className="text-gray-700 mb-3">{task.description}</p>
          <p className="text-sm text-gray-500 mb-4">
            Due: {task.dueDate || "N/A"}
          </p>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${
              task.status === "COMPLETED"
                ? "bg-green-100 text-green-700"
                : task.status === "OVERDUE"
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.status}
          </span>
          <div className="flex justify-between mt-3">
            {task.status !== "COMPLETED" && (
              <button
                onClick={() => onComplete(task.id)}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
              >
                Complete
              </button>
            )}
            <button
              onClick={() => onEdit(task)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
