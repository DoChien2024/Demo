import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { getApiUser } from "../../utils/authHelpers";

export default function Header({ userData }) {
  const [apiUser, setApiUser] = useState(() => getApiUser());

  // React to login/logout from API without requiring a full app rerender
  useEffect(() => {
    const sync = () => {
      setApiUser(getApiUser());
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
