import React, { useEffect, useState } from "react";
import { getAllTasks } from "../services/taskService";

export default function Progress(){
  const [percent, setPercent] = useState(0);
  useEffect(()=> {
    (async ()=>{
      const tasks = await getAllTasks();
      const completed = tasks.filter(t=>t.status==="COMPLETED").length;
      setPercent(tasks.length ? Math.round((completed/tasks.length)*100) : 0);
    })();
  }, []);
  return (
    <div className="card text-center">
      <h3 className="text-lg font-semibold mb-2">Progress</h3>
      <div className="text-3xl font-bold mb-3">{percent}%</div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-4 rounded">
        <div className="bg-green-500 h-4 rounded" style={{width:`${percent}%`}}/>
      </div>
    </div>
  );
}
