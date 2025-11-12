import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

// Attach token if available (skip for /auth/login)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  const url = (config?.url || "").toString();
  const isLogin = url.includes("/auth/login");
  config.headers = config.headers || {};
  // Always send JSON content type
  if (!config.headers["Content-Type"]) {
    config.headers["Content-Type"] = "application/json";
  }
  if (token && !isLogin) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err?.response?.data?.message || err.message || "Request error";
    return Promise.reject(new Error(message));
  }
);

export default api;
// Interceptor:
// Luôn thêm Content-Type: application/json
// Nếu có token trong localStorage và ko phải /auth/login thì thêm: Bearer <token>.
// Unwrap lỗi để trả ra Error(message).
