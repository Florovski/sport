import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useAppSelector } from "../hooks/reduxHooks";

const PrivateRoute = ({ children }) => {
  const { user: contextUser } = useAuth();
  const { user: reduxUser, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  const isLoggedIn = contextUser || reduxUser || isAuthenticated;

  if (!isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }

  return children;
};

export default PrivateRoute;
