import { NavLink } from "react-router-dom";

export default function AppLink({ prefetch = "none", className = "", ...props }) {
  return (
    <NavLink
      {...props}
      prefetch={prefetch}
      className={({ isActive }) =>
        `${className} ${isActive ? "active" : ""}`.trim()
      }
    />
  );
}
