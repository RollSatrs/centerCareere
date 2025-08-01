import { Navigate } from 'react-router-dom';

export function ProtectedRoute({ children }) {
  const isAuth = Boolean(localStorage.getItem('token')); // или свой способ проверки

  return isAuth ? children : <Navigate to="/auth" replace />;
}