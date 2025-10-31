import axios from "axios";
const BASE = "http://localhost:8080/api/v1/tasks";

export const getAllTasks = () => axios.get(BASE).then(r => r.data);
export const getTaskById = (id) => axios.get(`${BASE}/${id}`).then(r => r.data);
export const addTask = (task) => axios.post(BASE, task).then(r => r.data);
export const updateTask = (task) => axios.put(`${BASE}/${task.id}`, task).then(r => r.data);
export const deleteTask = (id) => axios.delete(`${BASE}/${id}`).then(r => r.data);
export const completeTask = (id) => axios.put(`${BASE}/${id}/complete`).then(r => r.data);
export const getTasksByStatus = (status) => axios.get(`${BASE}/status/${status}`).then(r => r.data);
export const getOverdueTasks = () => axios.get(`${BASE}/overdue`).then(r => r.data);
