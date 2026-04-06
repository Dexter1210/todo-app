import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUser, updateUser, deleteUser } from "../api/client";
import "../styles/profile.css";

export default function ProfilePage() {
  const { userId, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null); // {type:"success"|"error", text}
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!userId) return;
    getUser(userId)
      .then((r) => setForm((f) => ({ ...f, name: r.data.name, email: r.data.email })))
      .catch(() => setMsg({ type: "error", text: "Failed to load profile" }))
      .finally(() => setLoading(false));
  }, [userId]);

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password) payload.password = form.password;
      await updateUser(userId, payload);
      setMsg({ type: "success", text: "Profile updated!" });
      setForm((f) => ({ ...f, password: "" }));
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.detail || "Update failed" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteUser(userId);
      logout();
      navigate("/login");
    } catch {
      setMsg({ type: "error", text: "Could not delete account" });
    }
  };

  if (loading) return <div className="profile-loading">Loading…</div>;

  return (
    <div className="profile-root">
      <button className="back-btn" onClick={() => navigate("/")}>← Back to tasks</button>
      <div className="profile-card">
        <h2>Your Profile</h2>

        <form onSubmit={save} className="profile-form">
          <div className="field">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handle} />
          </div>
          <div className="field">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handle} />
          </div>
          <div className="field">
            <label>New Password <span>(leave blank to keep current)</span></label>
            <input name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" />
          </div>

          {msg && <div className={`profile-msg ${msg.type}`}>{msg.text}</div>}

          <button type="submit" className="save-btn" disabled={saving}>
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </form>

        <div className="danger-zone">
          <h3>Danger Zone</h3>
          {!confirmDelete ? (
            <button className="delete-btn" onClick={() => setConfirmDelete(true)}>Delete Account</button>
          ) : (
            <div className="confirm-delete">
              <p>This will permanently delete your account and all tasks. Are you sure?</p>
              <div className="confirm-actions">
                <button className="delete-btn" onClick={handleDelete}>Yes, Delete</button>
                <button className="cancel-btn" onClick={() => setConfirmDelete(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
