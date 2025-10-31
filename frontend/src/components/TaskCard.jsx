import React from "react";
import { completeTask, deleteTask } from "../services/taskService";

export default function TaskCard({ task, onRefresh, onEdit }) {
  const overdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status === "PENDING";

  const handleComplete = async () => { await completeTask(task.id); onRefresh(); };
  const handleDelete = async () => { if(window.confirm("Delete task?")) { await deleteTask(task.id); onRefresh(); } };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex-1">
        <h4 className={`font-semibold text-lg ${task.status==="COMPLETED"?"line-through":""}`}>{task.title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-300">{task.description}</p>
        <span className="text-xs text-gray-500">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={`px-2 py-1 rounded text-sm font-medium ${task.status==="COMPLETED" ? "bg-green-100 text-green-700" : overdue ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
          {task.status}
        </span>
        {task.status==="PENDING" && <button onClick={handleComplete} className="bg-green-600 px-2 py-1 text-white rounded">Complete</button>}
        <button onClick={()=>onEdit(task)} className="border px-2 py-1 rounded">Edit</button>
        <button onClick={handleDelete} className="bg-red-600 px-2 py-1 text-white rounded">Delete</button>
      </div>
    </div>
  );
}
