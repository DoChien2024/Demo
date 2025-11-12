import React from "react";
import { createBrowserRouter, Outlet, redirect } from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import LayoutWithSidebar from "../components/LayoutWithSidebar";
import ProtectedRoute from "./ProtectedRoute";
import ErrorBoundary from "../components/ErrorBoundary";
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
const NotFound = React.lazy(() => import("../pages/NotFound"));
const UserProfile = React.lazy(() => import("../pages/UserProfile"));

// route guard check api mode + token
function requireApiMode() {
  if (!isApiModeWithToken()) {
    throw redirect("/dashboard");
  }
  return null;
}

export function createAppRouter({ userData, setUserData, handleLogout }) {
  const SignupOrProfile = () => (
    userData ? <UserProfile userData={userData} /> : <Signup setUserData={setUserData} />
  );
  const DashboardWithProps = () => (
    <Dashboard userData={userData} setUserData={setUserData} />
  );
  const InfoWithProps = () => <Info userData={userData} />;

  return createBrowserRouter([
    {
      path: "/",
      element: <RootLayout userData={userData} onLogout={handleLogout} />,
      errorElement: <ErrorBoundary />,
      children: [
        {
          index: true,
          loader: () => redirect("/signup"),
        },

        { path: "signup", element: <SignupOrProfile /> },
        {
          path: "login",
          loader: () => {
            if (isAuthenticated()) {
              throw redirect("/dashboard");
            }
            return null;
          },
          element: <Login setUserData={setUserData} />,
        },
        { path: "contact", element: <Contact /> },
        { path: "about", element: <About /> },
        { path: "phone-codes", element: <PhoneCodes /> },

        {
          element: (
            <ProtectedRoute userData={userData}>
              <Outlet />
            </ProtectedRoute>
          ),
          children: [
            {
              element: (
                <LayoutWithSidebar>
                  <Outlet />
                </LayoutWithSidebar>
              ),
              children: [
                { path: "dashboard", element: <DashboardWithProps /> },
                { 
                  path: "products", 
                  element: <ProductsList />,
                  loader: requireApiMode
                },
                { 
                  path: "posts", 
                  element: <PostsList />,
                  loader: requireApiMode
                },
                { 
                  path: "todos", 
                  element: <TodosList />,
                  loader: requireApiMode
                },
                { path: "info", element: <InfoWithProps /> },
                { path: "user-profile", element: <UserProfile userData={userData} /> },
              ],
            },
          ],
        },

        { path: "*", element: <NotFound /> },
      ],
    },
  ]);
}
