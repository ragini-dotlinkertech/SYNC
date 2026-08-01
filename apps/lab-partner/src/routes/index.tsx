import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { LoginPage } from '../pages/auth/LoginPage';
import { OTPPage } from '../pages/auth/OTPPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { OrdersPage } from '../pages/orders/OrdersPage';
import { OrderDetailsPage } from '../pages/orderDetails/OrderDetailsPage';
import { TodaysSamplesPage } from '../pages/todaysSamples/TodaysSamplesPage';
import { CollectionSchedulePage } from '../pages/collectionSchedule/CollectionSchedulePage';
import { PatientsPage } from '../pages/patients/PatientsPage';
import { StaffPage } from '../pages/staff/StaffPage';
import { ResultEntryPage } from '../pages/resultEntry/ResultEntryPage';
import { ResultValidationPage } from '../pages/resultValidation/ResultValidationPage';
import { ReportsPage } from '../pages/reports/ReportsPage';
import { NotificationsPage } from '../pages/notifications/NotificationsPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { useAuthStore } from '../store/authStore';
import { RequireStaffRole } from '../layouts/RequireStaffRole';

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  return <>{children}</>;
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/otp" element={<OTPPage />} />
      <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/auth/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Portal Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="order/:id" element={<OrderDetailsPage />} />
        <Route path="samples-today" element={<TodaysSamplesPage />} />
        <Route path="schedule" element={<CollectionSchedulePage />} />
        <Route path="patients" element={<PatientsPage />} />
        <Route path="staff" element={<StaffPage />} />
        <Route path="result-entry/:id" element={<ResultEntryPage />} />
        <Route
          path="validation"
          element={
            <RequireStaffRole roles={['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST']}>
              <ResultValidationPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="reports"
          element={
            <RequireStaffRole roles={['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST']}>
              <ReportsPage />
            </RequireStaffRole>
          }
        />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Fallback Catch-all Redirect */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};
