import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // TEMP: allow any token for local testing
  if (!token) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;
