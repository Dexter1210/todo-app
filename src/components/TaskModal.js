import { useState } from "react";
import "../styles/modal.css";

export default function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    completed: task?.completed || false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handle = (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [e.target.name]: val }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Title is required"); return; }
    setSaving(true);
    setError("");
    try {
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to save task");
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{task ? "Edit Task" : "New Task"}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={submit} className="modal-form">
          <div className="field">
            <label>Title *</label>
            <input name="title" value={form.title} onChange={handle} placeholder="What needs to be done?" autoFocus />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handle} placeholder="Any extra details…" rows={3} />
          </div>
          {task && (
            <label className="checkbox-field">
              <input type="checkbox" name="completed" checked={form.completed} onChange={handle} />
              Mark as completed
            </label>
          )}
          {error && <div className="modal-error">{error}</div>}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel">Cancel</button>
            <button type="submit" className="modal-save" disabled={saving}>
              {saving ? "Saving…" : task ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
