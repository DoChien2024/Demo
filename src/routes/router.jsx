import React from "react";
import { createBrowserRouter, Outlet, redirect } from "react-router-dom";

import { BaseLayout, ProtectedRoute, ConditionalSidebarLayout } from "./layouts";
import LayoutWithSidebar from "../hooks/components/LayoutWithSidebar";
import ErrorBoundary from "../hooks/components/ErrorBoundary";
import { isApiModeWithToken, isAuthenticated } from "../utils/authHelpers";

const Signup = React.lazy(() => import("../pages/Signup"));
const Login = React.lazy(() => import("../pages/Login"));
const Dashboard = React.lazy(() => import("../pages/Dashboard"));
const ProductsList = React.lazy(() => import("../pages/products/ProductsList"));
const PostsList = React.lazy(() => import("../pages/posts/PostsList"));
const TodosList = React.lazy(() => import("../pages/todos/TodosList"));
const Info = React.lazy(() => import("../pages/Info"));
const PhoneCodes = React.lazy(() => import("../pages/PhoneCodes"));
const Contact = React.lazy(() => import("../pages/Contact"));
const About = React.lazy(() => import("../pages/About"));
const UserProfile = React.lazy(() => import("../pages/UserProfile"));

// NotFound không cần lazy load vì page nhỏ
import NotFound from "../pages/NotFound";

// route guard check api mode + token
function requireApiMode() {
  if (!isApiModeWithToken()) {
    throw redirect("/dashboard");
  }
  return null;
}

export function createAppRouter({ userData, setUserData, handleLogout }) {
  // === Simple Public Routes ===
  const simplePublicRoutes = [
    { index: true, loader: () => redirect("/signup") },
    { 
      path: "signup", 
      element: userData ? <UserProfile userData={userData} /> : <Signup setUserData={setUserData} /> 
    },
    {
      path: "login",
      loader: () => {
        if (isAuthenticated(userData)) throw redirect("/dashboard");
        return null;
      },
      element: <Login setUserData={setUserData} />,
    },
    { path: "phone-codes", element: <PhoneCodes /> },
  ];

  const conditionalSidebarRoutes = {
    element: <ConditionalSidebarLayout userData={userData} />,
    children: [
      { path: "contact", element: <Contact /> },
      { path: "about", element: <About /> },
    ],
  };

  // === Protected Dashboard Routes ===
  const protectedDashboardRoutes = [
    { path: "dashboard", element: <Dashboard userData={userData} setUserData={setUserData} /> },
    { path: "products", element: <ProductsList />, loader: requireApiMode },
    { path: "posts", element: <PostsList />, loader: requireApiMode },
    { path: "todos", element: <TodosList />, loader: requireApiMode },
    { path: "info", element: <Info userData={userData} /> },
    { path: "user-profile", element: <UserProfile userData={userData} /> },
  ];

  const protectedRoutesGroup = {
    element: <ProtectedRoute userData={userData} />,
    children: [
      {
        element: <BaseLayout userData={userData} onLogout={handleLogout} />,
        children: [
          {
            element: <LayoutWithSidebar />,
            children: protectedDashboardRoutes,
          },
        ],
      },
    ],
  };

  const publicRoutesGroup = {
    element: <BaseLayout userData={userData} onLogout={handleLogout} />,
    children: [...simplePublicRoutes, conditionalSidebarRoutes],
  };

  return createBrowserRouter([
    {
      path: "/",
      errorElement: <ErrorBoundary />,
      children: [
        publicRoutesGroup,
        protectedRoutesGroup,
      ],
    },
  ]);
}
