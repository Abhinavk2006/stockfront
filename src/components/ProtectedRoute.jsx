import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
    // Make sure isAuthenticated is being called as a function
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }
    
    return children;
};

export default ProtectedRoute;