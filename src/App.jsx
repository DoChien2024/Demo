import { useEffect, useMemo, useState } from "react";
import { RouterProvider } from "react-router-dom";
import LoadingScreen from "./hooks/components/LoadingScreen";
import { createAppRouter } from "./routes/router";
import { getCurrentUser, logout as authLogout } from "./utils/authHelpers";

export default function App() {
  const [userData, setUserData] = useState(() => getCurrentUser());

  const handleLogout = () => {
    setUserData(null);
    authLogout();
  };

  // sync userData vs localStorage
  useEffect(() => {
    const sync = () => {
      try {
        const currentUser = getCurrentUser();
        
        setUserData((prev) => {
          const prevStr = JSON.stringify(prev);
          const nextStr = JSON.stringify(currentUser);
          return prevStr !== nextStr ? currentUser : prev;
        });
      } catch {
        setUserData(null);
      }
    };
    window.addEventListener("auth-changed", sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("auth-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
// tạo router động
  const router = useMemo(() => createAppRouter({ userData, setUserData, handleLogout }), [userData]);

  return <RouterProvider router={router} fallbackElement={<LoadingScreen />} />;
}

