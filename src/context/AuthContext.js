import { createContext, useContext, useState, useCallback } from "react";
import { login as apiLogin, register as apiRegister } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("access_token"));
  const [userId, setUserId] = useState(() => {
    const t = localStorage.getItem("access_token");
    if (!t) return null;
    try {
      return JSON.parse(atob(t.split(".")[1])).sub;
    } catch {
      return null;
    }
  });

  const login = useCallback(async (username, password) => {
    const res = await apiLogin(username, password);
    console.debug("[auth] token response keys:", Object.keys(res.data));
    const access_token = res.data.access_token;
    if (!access_token) {
      console.error("[auth] No access_token in response!", res.data);
      throw new Error("No access_token returned from server");
    }
    localStorage.setItem("access_token", access_token);
    console.debug("[auth] token stored in localStorage:", !!localStorage.getItem("access_token"));
    setToken(access_token);
    const payload = JSON.parse(atob(access_token.split(".")[1]));
    setUserId(payload.sub);
    return payload.sub;
  }, []);

  const register = useCallback(async (email, name, password) => {
    await apiRegister(email, name, password);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("access_token");
    setToken(null);
    setUserId(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, userId, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);