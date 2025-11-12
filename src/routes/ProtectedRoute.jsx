import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/authHelpers";
/**
 * @param {object} children - render cpn nếu đc auth
 * @param {object} userData
 */
export default function ProtectedRoute({ children, userData }) {
  if (!isAuthenticated(userData)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
// bọc bv route cần auth, chưa auth thì redirect về /login(<ProtectedRoute></ProtectedRoute>)