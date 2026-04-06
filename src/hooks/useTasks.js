import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import * as api from "../api/client";

// Safely convert any FastAPI error detail to a string
function parseError(e) {
  const detail = e.response?.data?.detail;
  if (!detail) return "Request failed";
  if (Array.isArray(detail)) {
    // 422 Unprocessable Entity — array of {type, loc, msg, input} objects
    return detail.map((d) => `${d.loc?.slice(-1)[0]}: ${d.msg}`).join("; ");
  }
  return String(detail);
}

export function useTasks() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const res = await api.getTasks();
      setTasks(res.data);
    } catch (e) {
      setError(parseError(e));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const addTask = useCallback(async (data) => {
    const res = await api.createTask(data);
    setTasks((prev) => [res.data, ...prev]);
    return res.data;
  }, []);

  const editTask = useCallback(async (id, data) => {
    const res = await api.updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
    return res.data;
  }, []);

  const removeTask = useCallback(async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleComplete = useCallback(async (task) => {
    return editTask(task.id, { completed: !task.completed });
  }, [editTask]);

  return { tasks, loading, error, fetchTasks, addTask, editTask, removeTask, toggleComplete };
}