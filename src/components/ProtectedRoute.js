import React from 'react';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Hierarchy Check: Agar user ka role allowedRoles ki list mein hai toh entry milegi
  if (!allowedRoles.includes(userRole)) {
    toast.error(`Access Denied: ${userRole}s cannot access this portal.`);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;