import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import PublicLayout from './components/layout/PublicLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Jadwal from './pages/Jadwal';
import BookingForm from './pages/BookingForm';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import BookingManagement from './pages/admin/BookingManagement';
import CategoryManagement from './pages/admin/CategoryManagement';
import FacilityManagement from './pages/admin/FacilityManagement';
import PaymentVerification from './pages/admin/PaymentVerification';
import ScheduleManagement from './pages/admin/ScheduleManagement';
import HistoryManagement from './pages/admin/HistoryManagement';

import TrackBooking from './pages/TrackBooking';
import UploadPayment from './pages/UploadPayment';
import HistoryPublic from './pages/HistoryPublic';
import Tarif from './pages/Tarif';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes with Navbar & Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/jadwal" element={<Jadwal />} />
            <Route path="/riwayat" element={<HistoryPublic />} />
            <Route path="/tarif" element={<Tarif />} />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/tracking" element={<TrackBooking />} />
            <Route path="/upload-payment" element={<UploadPayment />} />
          </Route>

          {/* Login — standalone layout (no Navbar/Footer) */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes (Admin) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/bookings" element={<BookingManagement />} />
              <Route path="/admin/categories" element={<CategoryManagement />} />
              <Route path="/admin/facilities" element={<FacilityManagement />} />
              <Route path="/admin/payments" element={<PaymentVerification />} />
              <Route path="/admin/schedules" element={<ScheduleManagement />} />
              <Route path="/admin/histories" element={<HistoryManagement />} />
              {/* Fallback internal admin route */}
              <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />
            </Route>
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
