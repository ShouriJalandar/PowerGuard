import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Prevents logged-in users from accessing auth pages
const PublicRoute = () => {
  const { currentUser } = useAuth();

  if (currentUser) {
    return <Navigate to={`/${currentUser.role}/dashboard`} replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
