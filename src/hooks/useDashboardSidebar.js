import { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function useDashboardSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const totals = { products: 0, posts: 0, todos: 0 };

  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = useCallback(() => setSidebarOpen(p => !p), []);

  const handleLogout = () => {
    // Xóa tất cả các key liên quan đến authentication
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("apiUser");
    localStorage.removeItem("authMode");
    
    // Dispatch event để sync state
    window.dispatchEvent(new Event("auth-changed"));
    
    // Redirect về login
    navigate("/login", { replace: true });
  };

  const pathname = location.pathname;
  const startsWith = (prefix) => pathname.startsWith(prefix);

  return {
    sidebarOpen,
    toggleSidebar,
    totals,
    startsWith,
    handleLogout,
  };
}

