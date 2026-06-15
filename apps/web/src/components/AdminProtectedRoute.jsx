import React from 'react';
import { Navigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';

export default function AdminProtectedRoute({ children }) {
  const isAdmin = pb.authStore.isValid && pb.authStore.model?.collectionName === 'admin_users';
  
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}