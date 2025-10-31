import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { getAllTasks } from "../services/taskService";

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

export default function Analytics(){
  const [data, setData] = useState([]);
  useEffect(()=> {
    (async ()=>{
      const tasks = await getAllTasks();
      const completed = tasks.filter(t=>t.status==="COMPLETED").length;
      const pending = tasks.filter(t=>t.status==="PENDING").length;
      const overdue = tasks.filter(t=>t.status==="PENDING" && t.dueDate && new Date(t.dueDate) < new Date()).length;
      setData([{name:"Completed", value:completed},{name:"Pending", value:pending},{name:"Overdue", value:overdue}]);
    })();
  }, []);
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Task Analytics</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {data.map((entry, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex gap-4">
        {data.map(d => (
          <div key={d.name} className="text-sm">
            <div className="font-semibold">{d.name}</div>
            <div className="text-gray-600 dark:text-gray-300">{d.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
