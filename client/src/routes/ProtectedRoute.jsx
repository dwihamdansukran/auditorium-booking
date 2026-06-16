import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = () => {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-primary-200 border-t-primary-600" />
          <p className="text-sm text-surface-500 animate-pulse">Memuat...</p>
        </div>
      </div>
    );
  }

  return admin ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
