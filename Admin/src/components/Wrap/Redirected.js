import { Navigate } from "react-router-dom";

const RedirectIfLoggedIn = ({ children }) => {
  const token = localStorage.getItem("accesstoken");

  if (token) {
    return <Navigate to="/dashboard/admin/" replace />;
  }

  return children;
};

export default RedirectIfLoggedIn;
