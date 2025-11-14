import { Outlet } from "react-router-dom";
import AppLink from "./AppLink";
import useDashboardSidebar from "../useDashboardSidebar";
import { getAuthMode, hasApiAuth } from "../../utils/authHelpers";

export default function LayoutWithSidebar({ children }) {
  const {
    sidebarOpen,
    toggleSidebar,
    totals,
    handleLogout,
  } = useDashboardSidebar();

  const authMode = getAuthMode();
  const hasToken = hasApiAuth();
  const isApiMode = authMode === "api" && hasToken;

  return (
    <div className="dashboard-layout">
      <aside className={`sidebar-left ${sidebarOpen ? "open" : "closed"}`}>
        <button className="toggle-btn" onClick={toggleSidebar}>
          {sidebarOpen ? "◀" : "▶"}
        </button>

        {sidebarOpen && (
          <>
            <h3 className="sidebar-title">Menu</h3>
            <nav className="sidebar-nav">
              <AppLink to="/dashboard" className="sidebar-link">📊 Dashboard</AppLink>
              
              {/* Only show Products/Posts/Todos when logged in via API */}
              {isApiMode && (
                <>
                  <AppLink to="/products" className="sidebar-link">
                    🛒 Products <small>({totals.products})</small>
                  </AppLink>
                  <AppLink to="/posts" className="sidebar-link">
                    📝 Posts <small>({totals.posts})</small>
                  </AppLink>
                  <AppLink to="/todos" className="sidebar-link">
                    ✅ Todos <small>({totals.todos})</small>
                  </AppLink>
                </>
              )}

              <AppLink to="/info" className="sidebar-link">ℹ️ Info</AppLink>
              <AppLink to="/about" className="sidebar-link">📖 About</AppLink>
              <AppLink to="/contact" className="sidebar-link">📞 Contact</AppLink>
              <AppLink to="/user-profile" className="sidebar-link">👤 User Profile</AppLink>

              <button onClick={handleLogout}
                className="sidebar-link logout-link"
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                🔒 Logout
              </button>
            </nav>
          </>
        )}
      </aside>

      <div className="dashboard-content">
        {children || <Outlet />}
      </div>
    </div>
  );
}
