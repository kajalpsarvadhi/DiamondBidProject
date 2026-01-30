import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../auth/Login';
import { ProtectedRoute } from './ProtectedRoute';

import AdminLayout from '../admin/layout/AdminLayout';
import Dashboard from '../admin/pages/Dashboard';
import Users from '../admin/pages/Users';
import Diamonds from '../admin/pages/Diamonds';
import Bids from '../admin/pages/Bids';

import UserLayout from '../user/layout/UserLayout';
import ActiveBids from '../user/pages/ActiveBids';
import BidDetails from '../user/pages/BidDetails';
import BidResult from '../user/pages/BidResult';

export function AppRouter() {
  return (
    <Routes>
      {/* DEFAULT */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* LOGIN */}
      <Route path="/login" element={<Login />} />

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="diamonds" element={<Diamonds />} />
        <Route path="bids" element={<Bids />} />
      </Route>

      {/* USER */}
      <Route
        path="/user"
        element={
          <ProtectedRoute role="USER">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ActiveBids />} />
        <Route path="bids/:bidId" element={<BidDetails />} />
        <Route path="bids/:bidId/result" element={<BidResult />} />
      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
