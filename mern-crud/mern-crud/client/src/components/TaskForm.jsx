import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  description: "",
  completed: false
};

export default function TaskForm({ onSubmit, editingTask, onCancelEdit, loading }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        completed: editingTask.completed || false
      });
    } else {
      setForm(initialForm);
    }
  }, [editingTask]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.title.trim().length < 3) {
      setError("Title must be at least 3 characters");
      return;
    }

    await onSubmit(form);

    if (!editingTask) {
      setForm(initialForm);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit task" : "Create task"}</h2>

      {error && <p className="error">{error}</p>}

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter task title"
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter task description"
          rows="4"
        />
      </label>

      <label className="checkbox">
        <input
          type="checkbox"
          name="completed"
          checked={form.completed}
          onChange={handleChange}
        />
        Completed
      </label>

      <div className="actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : editingTask ? "Update Task" : "Create Task"}
        </button>

        {editingTask && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
