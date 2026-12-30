import React from 'react';
import { Navigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  allowedRole: UserRole;
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRole, children }) => {
  const { currentUser } = useStore();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== allowedRole) {
    // Strictly redirect users to their own role's dashboard
    return (
      <Navigate
        to={currentUser.role === 'seller' ? '/seller/dashboard' : '/buyer/dashboard'}
        replace
      />
    );
  }

  return <>{children}</>;
};
