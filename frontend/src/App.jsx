import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext"; // Import useAuth here
import "./App.css";
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from './components/ui/sonner';
import api from "./api/axios";

// Public pages
import Home from "./pages/home";

// Auth pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Profile from "./pages/auth/Profile";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import Reports from "./pages/admin/Reports";
import Settings from "./pages/admin/Settings";

// Clinician pages
import ClinicianDashboard from "./pages/clinician/Dashboard";
import PatientList from "./pages/clinician/PatientList";
import Schedule from "./pages/clinician/Schedule";
import RequestManagement from "./pages/clinician/RequestManagement";

// Patient pages
import PatientDashboard from "./pages/patient/Dashboard";
import Appointment from "./pages/patient/Appointment";
import Records from "./pages/patient/Records";
import RequestCertificate from "./pages/patient/RequestCertificate";
import UploadDocument from "./pages/patient/UploadDocument";

// Create a wrapper component that conditionally applies Layout
const RouteWrapper = ({ children, requireLayout = false }) => {
  if (requireLayout) {
    return <Layout>{children}</Layout>;
  }
  return children;
};

// Dashboard redirect component - MUST be inside AuthProvider
const DashboardRedirect = () => {
  const { user } = useAuth(); // This only works inside AuthProvider
  
  console.log('DashboardRedirect - User:', user); // Debug log
  
  if (!user) {
    console.log('No user, redirecting to login');
    return <Navigate to="/auth/login" replace />;
  }
  
  // Check if user has role property
  if (user.role) {
    console.log('User role found:', user.role);
    switch (user.role) {
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      case 'clinician':
        return <Navigate to="/clinician/dashboard" replace />;
      case 'patient':
        return <Navigate to="/patient/dashboard" replace />;
      default:
        console.log('Unknown role, redirecting to home');
        return <Navigate to="/" replace />;
    }
  } else {
    console.log('No role found in user object, redirecting to home');
    console.log('User object keys:', Object.keys(user));
    return <Navigate to="/" replace />;
  }
};

const App = () => {
  useEffect(() => {
    api.get('/sanctum/csrf-cookie').catch(() =>{});
  }, []);

  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes without Layout */}
          <Route path="/" element={<Home />} />
          
          {/* Auth routes without Layout */}
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/verify-email" element={<VerifyEmail />} />

          {/* Dashboard redirect route */}
          <Route 
            path="/dashboard" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute>
                  <DashboardRedirect />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />

          {/* Protected routes with Layout */}
          <Route 
            path="/auth/profile" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />

          {/* Admin routes with Layout */}
          <Route 
            path="/admin/dashboard" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/admin/manage-users" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageUsers />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/admin/reports" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['admin']}>
                  <Reports />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/admin/settings" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['admin']}>
                  <Settings />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />

          {/* Clinician routes with Layout */}
          <Route 
            path="/clinician/dashboard" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['clinician']}>
                  <ClinicianDashboard />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/clinician/patients" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['clinician']}>
                  <PatientList />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/clinician/schedule" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['clinician']}>
                  <Schedule />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/clinician/requests" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['clinician']}>
                  <RequestManagement />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />

          {/* Patient routes with Layout */}
          <Route 
            path="/patient/dashboard" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientDashboard />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/patient/appointment" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['patient']}>
                  <Appointment />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/patient/records" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['patient']}>
                  <Records />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/patient/request-certificate" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['patient']}>
                  <RequestCertificate />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />
          <Route 
            path="/patient/upload-document" 
            element={
              <RouteWrapper requireLayout={true}>
                <ProtectedRoute allowedRoles={['patient']}>
                  <UploadDocument />
                </ProtectedRoute>
              </RouteWrapper>
            } 
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </AuthProvider>
    </Router>
  );
};

export default App;