import { Routes, Route } from 'react-router-dom';
import CatalogPage from '../pages/CatalogPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import ReservationStatusPage from '../pages/ReservationStatusPage';
import AdminLoginPage from '../pages/AdminLoginPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<CatalogPage />} />
    <Route path="/producto/:id" element={<ProductDetailPage />} />
    <Route path="/reserva/:codigo" element={<ReservationStatusPage />} />
    <Route path="/admin/login" element={<AdminLoginPage />} />
    <Route path="/admin" element={<AdminDashboardPage />} />
  </Routes>
);

export default AppRoutes;
