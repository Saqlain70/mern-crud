import { useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask
} from "./api/tasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  async function loadTasks() {
    try {
      setPageLoading(true);
      setApiError("");
      const result = await fetchTasks();
      setTasks(result.data);
    } catch (error) {
      setApiError(
        error?.response?.data?.message || "Failed to load tasks"
      );
    } finally {
      setPageLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(form) {
    try {
      setLoading(true);
      setApiError("");

      if (editingTask) {
        const result = await updateTask(editingTask._id, form);
        setTasks((prev) =>
          prev.map((task) => (task._id === editingTask._id ? result.data : task))
        );
        setEditingTask(null);
      } else {
        const result = await createTask(form);
        setTasks((prev) => [result.data, ...prev]);
      }
    } catch (error) {
      setApiError(
        error?.response?.data?.message || "Request failed"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      setApiError("");
      await deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));

      if (editingTask?._id === id) {
        setEditingTask(null);
      }
    } catch (error) {
      setApiError(
        error?.response?.data?.message || "Delete failed"
      );
    }
  }

  return (
    <main className="container">
      <header className="hero">
        <h1>MERN CRUD Tasks</h1>
        <p>Production-ready MongoDB + Express + React starter</p>
      </header>

      {apiError && <div className="alert">{apiError}</div>}

      <TaskForm
        onSubmit={handleSubmit}
        editingTask={editingTask}
        onCancelEdit={() => setEditingTask(null)}
        loading={loading}
      />

      <TaskList
        tasks={tasks}
        onEdit={setEditingTask}
        onDelete={handleDelete}
        loading={pageLoading}
      />
    </main>
  );
}
