import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../hooks/useTasks";
import TaskItem from "../components/TaskItem";
import TaskModal from "../components/TaskModal";
import "../styles/dashboard.css";

const FILTERS = ["All", "Active", "Completed"];

export default function Dashboard() {
  const { logout, userId } = useAuth();
  const { tasks, loading, error, addTask, editTask, removeTask, toggleComplete } = useTasks();
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null); // null | "new" | task-object
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  const filtered = tasks.filter((t) => {
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
    return true;
  });

  const counts = {
    All: tasks.length,
    Active: tasks.filter((t) => !t.completed).length,
    Completed: tasks.filter((t) => t.completed).length,
  };

  const handleSave = async (data) => {
    if (modal === "new") {
      await addTask(data);
    } else {
      await editTask(modal.id, data);
    }
    setModal(null);
  };

  return (
    <div className="dash-root">
      <aside className="dash-sidebar">
        <div className="sidebar-brand">
          <span className="sidebar-logo">✦</span>
          <span>Taskline</span>
        </div>
        <nav className="sidebar-nav">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`nav-item ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              <span className="nav-label">{f}</span>
              <span className="nav-count">{counts[f]}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="profile-btn" onClick={() => navigate("/profile")}>⚙ Profile</button>
          <button className="logout-btn" onClick={handleLogout}>↪ Sign out</button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-header">
          <div>
            <h2>{filter} Tasks</h2>
            <span className="dash-subtitle">{counts[filter]} item{counts[filter] !== 1 ? "s" : ""}</span>
          </div>
          <button className="add-btn" onClick={() => setModal("new")}>+ New Task</button>
        </header>

        {loading && <div className="dash-state">Loading…</div>}
        {error && <div className="dash-state error">{error}</div>}

        {!loading && filtered.length === 0 && (
          <div className="dash-empty">
            <span>✦</span>
            <p>No {filter.toLowerCase()} tasks yet.</p>
            {filter !== "Completed" && (
              <button onClick={() => setModal("new")}>Create one</button>
            )}
          </div>
        )}

        <ul className="task-list">
          {filtered.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => toggleComplete(task)}
              onEdit={() => setModal(task)}
              onDelete={() => removeTask(task.id)}
            />
          ))}
        </ul>
      </main>

      {modal && (
        <TaskModal
          task={modal === "new" ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
