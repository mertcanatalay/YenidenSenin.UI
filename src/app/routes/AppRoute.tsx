import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import LoginPage from '../../features/auth/pages/LoginPage';
import RegisterPage from '../../features/auth/pages/RegisterPage';
import theme from '../../theme/theme';
import PanelLayout from '../layouts/AdminLayout/PanelLayout';
import ProductListPage from '../../features/admin/product/pages/ProductListPage';
import DashboardPage from '../../features/admin/dashboard/pages/DashboardPage';
import StoreProductsPage from '../../features/store/product/pages/StoreProductsPage';
export default function AppRoute() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Panel sayfaları: Sol menülü PanelLayout içinde açılır */}
          <Route path="/panel" element={<PanelLayout />}>
            <Route path="products" element={<ProductListPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>

          <Route path="/store" element={<StoreProductsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
