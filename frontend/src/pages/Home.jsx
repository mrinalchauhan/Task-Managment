import React, { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { getAllTasks, getTasksByStatus, getOverdueTasks } from "../services/taskService";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("ALL");

  const loadTasks = async () => {
    if(filter==="ALL") setTasks(await getAllTasks());
    else if(filter==="OVERDUE") setTasks(await getOverdueTasks());
    else setTasks(await getTasksByStatus(filter));
  };

  useEffect(()=> { loadTasks(); }, [filter]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <TaskForm editing={editing} onSaved={loadTasks} onClose={()=>setEditing(null)} />
        <div className="flex flex-wrap gap-2 mt-4">
          {["ALL","PENDING","COMPLETED","OVERDUE"].map(f =>
            <button key={f} onClick={()=>setFilter(f)}
              className={`px-3 py-1 rounded ${filter===f ? "bg-blue-600 text-white":"bg-white/30 dark:bg-gray-700"}`}>{f}</button>)}
        </div>
      </div>
      <div className="lg:col-span-2">
        <TaskList tasks={tasks} onRefresh={loadTasks} onEdit={setEditing} />
      </div>
    </div>
  );
}
