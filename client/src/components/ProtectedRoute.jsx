import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { role } = useAuth();

  // If the user's current mock role (from the context) is not in the allowed roles array,
  // we redirect them to a generic access denied or fallback route (like home).
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
