import { Navigate } from 'react-router-dom';

export function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('authToken'); // or from Zustand/context

  // If not logged in, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}
