import React from "react";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onRefresh, onEdit }) {
  if (!tasks.length) return <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">No tasks</div>;
  return (
    <div className="flex flex-col gap-3">
      {tasks.map(t => <TaskCard key={t.id} task={t} onRefresh={onRefresh} onEdit={onEdit} />)}
    </div>
  );
}
