import { Suspense } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Header from "../hooks/components/Header";
import Footer from "../hooks/components/Footer";
import LoadingScreen from "../hooks/components/LoadingScreen";
import LayoutWithSidebar from "../hooks/components/LayoutWithSidebar";
import { isAuthenticated } from "../utils/authHelpers";

/**
 * Base Layout - Header + Footer + Suspense
 * Có thể tái sử dụng cho mọi loại routes
 */
export function BaseLayout({ userData, onLogout }) {
  return (
    <div className="app-layout">
      <Header userData={userData} onLogout={onLogout} />
      <main className="main-content">
        <Suspense fallback={<LoadingScreen />}> 
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

/**
 * Protected Route Guard
 */
export function ProtectedRoute({ userData }) {
  if (!isAuthenticated(userData)) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

/**
 * Conditional Sidebar Layout
 * Hiển thị sidebar nếu đã login, không thì chỉ content
 */
export function ConditionalSidebarLayout({ userData }) {
  if (isAuthenticated(userData)) {
    // LayoutWithSidebar tự render <Outlet /> bên trong
    return <LayoutWithSidebar />;
  }
  
  return <Outlet />;
}
