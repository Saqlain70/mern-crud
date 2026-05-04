import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export async function fetchTasks() {
  const { data } = await API.get("/tasks");
  return data;
}

export async function createTask(payload) {
  const { data } = await API.post("/tasks", payload);
  return data;
}

export async function updateTask(id, payload) {
  const { data } = await API.put(`/tasks/${id}`, payload);
  return data;
}

export async function deleteTask(id) {
  const { data } = await API.delete(`/tasks/${id}`);
  return data;
}
