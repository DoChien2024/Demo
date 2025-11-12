import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header({ userData }) {
  const [apiUser, setApiUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("apiUser") || "null");
    } catch {
      return null;
    }
  });

  // React to login/logout from API without requiring a full app rerender
  useEffect(() => {
    const sync = () => {
      try {
        setApiUser(JSON.parse(localStorage.getItem("apiUser") || "null"));
      } catch {
        setApiUser(null);
      }
    };
    window.addEventListener("auth-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("auth-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  
  const isAuth = !!apiUser || !!userData;
  console.log("Header render, isAuth:", isAuth);
  return (
    <header className="header">
      <h1 className="header-title">My App</h1>
      {!isAuth && (
        <nav className="nav">
          <NavLink to="/signup" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Signup</NavLink>
          <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Login</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Contact</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>About</NavLink>
        </nav>
      )}
    </header>
  );
}
