export default function TaskList({ tasks, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="card">Loading tasks...</div>;
  }

  if (!tasks.length) {
    return <div className="card">No tasks found.</div>;
  }

  return (
    <div className="list">
      {tasks.map((task) => (
        <article className="card" key={task._id}>
          <div className="task-top">
            <div>
              <h3>{task.title}</h3>
              <p>{task.description || "No description"}</p>
            </div>
            <span className={task.completed ? "badge done" : "badge pending"}>
              {task.completed ? "Completed" : "Pending"}
            </span>
          </div>

          <div className="actions">
            <button onClick={() => onEdit(task)}>Edit</button>
            <button className="danger" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
