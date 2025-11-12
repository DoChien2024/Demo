import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";

// Keys used in localStorage
const LS_KEYS = {
  token: "accessToken",
  apiUser: "apiUser",
  localUser: "loggedUser",
};

export default function useAuth() {
  const [token, setToken] = useState(localStorage.getItem(LS_KEYS.token) || "");
  const [apiUser, setApiUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_KEYS.apiUser) || "null");
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!token || !!localStorage.getItem(LS_KEYS.localUser);

  const fetchCurrentUser = useCallback(async () => {
    const { data } = await api.get("/auth/me");
    localStorage.setItem(LS_KEYS.apiUser, JSON.stringify(data));
    setApiUser(data);
    // notify app
    window.dispatchEvent(new Event("auth-changed"));
    return data;
  }, []);

  const loginApi = useCallback(async (usernameOrEmail, password) => {
    let username = (usernameOrEmail || "").trim();
    password = (password || "").trim();
    if (/^\S+@\S+$/i.test(usernameOrEmail)) {
      try {
        const { data } = await api.get("/users/search", {
          params: { q: usernameOrEmail },
        });
        const users = data?.users || [];
        const u = users.find((x) => (x?.email || "").toLowerCase() === usernameOrEmail.toLowerCase()) || users[0];
        if (!u?.username) throw new Error("Email không tồn tại trên demo API");
        username = u.username;
      } catch (err) {
        throw new Error(err.message || "Không tìm thấy email trên API");
      }
    }

    // DummyJSON login { username, password }
  const { data } = await api.post("/auth/login", { username, password });
    const t = data?.token || data?.accessToken;
    if (!t) throw new Error("Invalid credentials");
    localStorage.setItem(LS_KEYS.token, t);
    setToken(t);
    window.dispatchEvent(new Event("auth-changed"));
    // Fetch current user right away
    const me = await fetchCurrentUser();
    return me;
  }, [fetchCurrentUser]);

  const logout = useCallback(() => {
    localStorage.removeItem(LS_KEYS.token);
    localStorage.removeItem(LS_KEYS.apiUser);
    localStorage.removeItem(LS_KEYS.localUser); 
    setToken("");
    setApiUser(null);
    window.dispatchEvent(new Event("auth-changed"));
  }, []);

  useEffect(() => {
    // if có token-> ko có apiUser cached, try to load it one time
    if (token && !apiUser) {
      fetchCurrentUser().catch(() => {});
    }
  }, [token, apiUser, fetchCurrentUser]);

  // Keep hook state in sync when other parts of app mutate localStorage
  useEffect(() => {
    const syncFromStorage = () => {
      const t = localStorage.getItem(LS_KEYS.token) || "";
      setToken((prev) => (prev !== t ? t : prev));
      try {
        const u = JSON.parse(localStorage.getItem(LS_KEYS.apiUser) || "null");
        setApiUser((prev) => (JSON.stringify(prev) !== JSON.stringify(u) ? u : prev));
      } catch {
        setApiUser(null);
      }
    };
    window.addEventListener("auth-changed", syncFromStorage);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener("auth-changed", syncFromStorage);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  return {
    token,
    apiUser,
    isAuthenticated,
    loginApi,
    logout,
    fetchCurrentUser,
  };
}

export function getApiUserSync() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEYS.apiUser) || "null");
  } catch {
    return null;
  }
}


// loginApi(usernameOrEmail, password):
// nhập email, code có bước tìm username qua /users/search?q=... (login bằng email). Sau đó POST /auth/login { username, password }.
// Lưu token vào localStorage (key “accessToken”);gọi GET /auth/me lấy thông tin người dùng, lưu “apiUser” và phát event “auth-changed”.
// fetchCurrentUser():
// GET /auth/me, lưu “apiUser” và phát “auth-changed”.
// logout():
// Xóa token/apiUser, phát “auth-changed”.