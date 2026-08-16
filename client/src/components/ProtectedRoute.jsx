import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, allowedRole }) {
  // Replace this mock check with your actual authentication logic (e.g., localStorage or Context API)
  const isAuthenticated = true; // Set to true if logged in
  const userRole = 'admin'; // Example role ('admin' or 'student')

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (allowedRole && userRole !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}