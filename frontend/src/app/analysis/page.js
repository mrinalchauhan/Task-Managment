"use client";

import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { getAllTasks, getOverdueTasks } from "../../services/taskService";

const COLORS = ["orange", "green", "red"];

export default function AnalysisPage() {
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAnalysis = async () => {
    setLoading(true);
    try {
      const allTasks = await getAllTasks();
      const overdueTasks = await getOverdueTasks();

      const overdueCount = overdueTasks.length;
      const completedCount = allTasks.filter(t => t.status === "COMPLETED").length;
      const pendingCount = allTasks.filter(t => t.status === "PENDING").length - overdueCount;

      setStatusData([
        { name: "Pending", value: pendingCount },
        { name: "Completed", value: completedCount },
        { name: "Overdue", value: overdueCount },
      ]);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <p className="text-xl text-gray-700 dark:text-gray-200">Loading analysis...</p>
      </div>
    );
  }

  const totalTasks = statusData.reduce((acc, t) => acc + t.value, 0);

  return (
    <div className="min-h-screen relative #a2d0dc ">
      {/* Background blur layer */}
      <div className="absolute inset-0 dark:from-gray-800 dark:via-gray-700 dark:to-gray-900 filter blur-2xl opacity-40"></div>

      <div className="relative flex flex-col items-center p-6">
        <h1 className="text-3xl font-bold mb-8 text-black ">
          Task Analysis
        </h1>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          {/* Pie Chart */}
          <PieChart width={400} height={400}>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>

          {/* Analysis Info */}
          <div className="flex flex-col justify-center items-center gap-3 p-4">
            <p className="text-lg font-semibold text-gray-800 ">
              Total Tasks: {totalTasks}
            </p>
            <p className="text-lg font-semibold text-orange-600 ">
              Pending Tasks: {statusData.find(s => s.name === "Pending")?.value || 0}
            </p>
            <p className="text-lg font-semibold text-green-700 ">
              Completed Tasks: {statusData.find(s => s.name === "Completed")?.value || 0}
            </p>
            <p className="text-lg font-semibold text-red-600 ">
              Overdue Tasks: {statusData.find(s => s.name === "Overdue")?.value || 0}
            </p>

            {/* Progress Bars */}
            <div className="w-full mt-6 space-y-3">
              {statusData.map((s, idx) => {
                const percentage = totalTasks ? ((s.value / totalTasks) * 100).toFixed(1) : 0;
                return (
                  <div key={idx}>
                    <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
                      <span>{s.name}</span>
                      <span>{percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className={`h-4 rounded-full`}
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: COLORS[idx % COLORS.length],
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
