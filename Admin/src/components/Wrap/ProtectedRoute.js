import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("accesstoken");
  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/dashboard/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
