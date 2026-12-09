import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '../layouts/AuthLayout/theme';
import LoginPage from '../../features/auth/api/pages/LoginPage';
import RegisterPage from '../../features/auth/api/pages/RegisterPage';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Ana Sayfa ve Mağaza Rotaları */}
          {/* <Route path="/" element={<HomePage />} /> */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Auth Rotaları (Navbar/Footer olmadan tam ekran) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Tanımsız rotaları ana sayfaya yönlendir */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}