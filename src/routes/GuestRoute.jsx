import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/** Where to send a user after sign-in: the page they were sent away from, or the dashboard. */
export const getPostLoginPath = (location) => {
  const from = location.state?.from;
  if (!from?.pathname) return '/dashboard';
  return `${from.pathname}${from.search || ''}`;
};

/**
 * Pages only for signed-out visitors (login, signup, forgot password).
 * A signed-in user is sent on to where they were going instead.
 */
export const GuestRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={getPostLoginPath(location)} replace />;
  }

  return <Outlet />;
};
