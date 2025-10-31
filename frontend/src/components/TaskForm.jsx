import React, { useState, useEffect } from "react";
import { addTask, updateTask } from "../services/taskService";

export default function TaskForm({ onSaved, editing, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setDescription(editing.description);
      setDueDate(editing.dueDate || "");
    } else {
      setTitle(""); setDescription(""); setDueDate("");
    }
  }, [editing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title required");
    const payload = {
      title,
      description,
      dueDate: dueDate || null,
      status: editing?.status || "PENDING",
      id: editing?.id,
    };
    try {
      if (editing) await updateTask(payload);
      else await addTask(payload);
      onSaved();
      if (onClose) onClose();
      setTitle(""); setDescription(""); setDueDate("");
    } catch (err) {
      console.error(err);
      alert("Failed to save task");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-3">{editing ? "Edit Task" : "Add Task"}</h3>
      <input
        className="w-full p-2 border rounded mb-2 bg-transparent"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded mb-2 bg-transparent"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <input
        type="date"
        className="w-full p-2 border rounded mb-3 bg-transparent"
        value={dueDate || ""}
        onChange={e => setDueDate(e.target.value)}
      />
      <div className="flex justify-end gap-2">
        {editing && <button type="button" onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>}
        <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">{editing ? "Save" : "Add"}</button>
      </div>
    </form>
  );
}
