"use client";
import React from "react";
import TaskForm from "../../components/TaskForm";
import { addTask } from "../../services/taskService";
import { useRouter } from "next/navigation";

export default function AddTaskPage() {
  const router = useRouter();

  const handleSubmit = async (task) => {
    await addTask(task);
    router.push("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <TaskForm onSubmit={handleSubmit} />
    </div>
  );
}
