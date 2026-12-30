import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { ToastContainer } from './components/ToastContainer';
import { ProtectedRoute } from './components/ProtectedRoute';

import { HomePage } from './pages/HomePage';
import { PublicMarketplacePage } from './pages/PublicMarketplacePage';
import { PublicFlowerDetailPage } from './pages/PublicFlowerDetailPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

import { BuyerDashboardPage } from './pages/buyer/BuyerDashboardPage';
import { BuyerMarketplacePage } from './pages/buyer/BuyerMarketplacePage';
import { BuyerFlowerDetailPage } from './pages/buyer/BuyerFlowerDetailPage';
import { BuyerOrdersPage } from './pages/buyer/BuyerOrdersPage';
import { BuyerProfilePage } from './pages/buyer/BuyerProfilePage';

import { SellerDashboardPage } from './pages/seller/SellerDashboardPage';
import { SellerListingsPage } from './pages/seller/SellerListingsPage';
import { SellerAddEditListingPage } from './pages/seller/SellerAddEditListingPage';
import { SellerOrdersPage } from './pages/seller/SellerOrdersPage';
import { SellerProfilePage } from './pages/seller/SellerProfilePage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/marketplace" element={<PublicMarketplacePage />} />
          <Route path="/flowers/:id" element={<PublicFlowerDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Buyer Protected Routes */}
          <Route
            path="/buyer/dashboard"
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer/marketplace"
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyerMarketplacePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer/flowers/:id"
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyerFlowerDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer/orders"
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyerOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer/profile"
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyerProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Seller Protected Routes */}
          <Route
            path="/seller/dashboard"
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/listings"
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerListingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/listings/new"
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerAddEditListingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/listings/:id/edit"
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerAddEditListingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/orders"
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/profile"
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </HashRouter>
    </StoreProvider>
  );
}

export default App;
