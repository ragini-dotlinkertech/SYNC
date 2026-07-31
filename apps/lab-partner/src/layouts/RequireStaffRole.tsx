import React from 'react';
import { Navigate } from 'react-router-dom';
import { hasAccess } from '@sync-platform/permissions';
import { useAuthStore } from '../store/authStore';
import { UserStaffProfile } from '../types';

/** Route-level guard — redirects to the dashboard if the signed-in staff role isn't listed. */
export const RequireStaffRole: React.FC<{
  roles: UserStaffProfile['role'][];
  children: React.ReactNode;
}> = ({ roles, children }) => {
  const { user } = useAuthStore();
  if (!hasAccess(user?.role, roles)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
};
