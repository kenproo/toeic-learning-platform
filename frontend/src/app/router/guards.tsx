import type {ReactNode} from 'react';
import {Navigate, useLocation} from 'react-router-dom';
import {useAuthStore} from '../store/authStore';

export function ProtectedRoute({children}: {children: ReactNode}) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const location = useLocation();

  return isAuthenticated
    ? <>{children}</>
    : <Navigate to="/login" replace state={{from: location.pathname}}/>;
}

export function PublicRoute({children}: {children: ReactNode}) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <Navigate to="/" replace/> : <>{children}</>;
}

export function RoleBasedRoute({
  roles,
  children,
}: {
  roles: string[];
  children: ReactNode;
}) {
  const currentUser = useAuthStore((state) => state.currentUser);
  const canAccess = currentUser?.roles.some((role) => roles.includes(role));
  return canAccess ? <>{children}</> : <Navigate to="/403" replace/>;
}
