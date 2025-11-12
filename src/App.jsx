import { useEffect, useMemo, useState } from "react";
import { RouterProvider } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen";
import { createAppRouter } from "./routes/router";

export default function App() {
  const [userData, setUserData] = useState(
    JSON.parse(localStorage.getItem("loggedUser")) || null
  );

  const handleLogout = () => {
    setUserData(null);
    // Xóa các key lq authentication
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("apiUser");
    localStorage.removeItem("authMode");
    // ko xóa user là ds all users đã đk 
    window.dispatchEvent(new Event("auth-changed"));
  };
  // sync userData vs localStorage
  useEffect(() => {
    const sync = () => {
      try {
        const u = JSON.parse(localStorage.getItem("loggedUser") || "null");
        setUserData((prev) => {
          const prevStr = JSON.stringify(prev);
          const nextStr = JSON.stringify(u);
          return prevStr !== nextStr ? u : prev;
        });
      } catch {
        setUserData(null);
      }
    };
    window.addEventListener("auth-changed", sync);
    window.addEventListener("storage", sync);

    const handleBeforeUnload = () => {
      localStorage.removeItem("loggedUser");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("apiUser");
      localStorage.removeItem("authMode");
    };
    // lắng nghe event
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("auth-changed", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);
// tạo router động
  const router = useMemo(() => createAppRouter({ userData, setUserData, handleLogout }), [userData]);

  return <RouterProvider router={router} fallbackElement={<LoadingScreen />} />;
}

