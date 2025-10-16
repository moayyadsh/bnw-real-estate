
import React, { useState, createContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/public/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import OtpPage from './pages/auth/OtpPage';
import UploadDocumentsPage from './pages/auth/UploadDocumentsPage';
import RegistrationStatusPage from './pages/auth/RegistrationStatusPage';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import Portfolio from './pages/dashboard/Portfolio';
import Documents from './pages/dashboard/Documents';
import Distributions from './pages/dashboard/Distributions';
import Reports from './pages/dashboard/Reports';
import { RegistrationStatus } from './types';


interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  registrationStatus: RegistrationStatus;
  setRegistrationStatus: React.Dispatch<React.SetStateAction<RegistrationStatus>>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [registrationStatus, setRegistrationStatus] = useState<RegistrationStatus>(RegistrationStatus.PENDING);

  const login = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, registrationStatus, setRegistrationStatus }}>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/strategy" element={<HomePage />} />
          <Route path="/team" element={<HomePage />} />
          <Route path="/reports" element={<HomePage />} />

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/upload-documents" element={<UploadDocumentsPage />} />
          <Route path="/registration-status" element={<RegistrationStatusPage />} />

          {/* Protected Dashboard Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="documents" element={<Documents />} />
            <Route path="distributions" element={<Distributions />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </HashRouter>
    </AuthContext.Provider>
  );
};

export default App;
