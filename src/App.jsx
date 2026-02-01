import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from 'react-error-boundary';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import ErrorFallback from './components/ErrorFallback';
import SEO from './components/SEO';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductGallery from './components/ProductGallery';

import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import AdminSignup from './pages/AdminSignup';
import AdminLogin from './pages/AdminLogin';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import PaymentHistory from './pages/PaymentHistory';
import PaymentCallback from './pages/PaymentCallback';
import PaymentSuccess from './pages/PaymentSuccess';
import AdminOrders from './pages/AdminOrders';
import OrderSuccess from './pages/OrderSuccess';
import Account from './pages/Account';
import PrivateEvents from './pages/PrivateEvents';

import AdminLogistics from './pages/AdminLogistics';
import WhisperVault from './pages/WhisperReplyModal';

export default function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onReset={() => (window.location.href = '/')}
      >
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <AuthProvider>
            <CartProvider>
              <div className="flex flex-col min-h-screen bg-[#050505] text-white selection:bg-amber-500/30">
                <SEO
                  title="Celestial Sanctuary"
                  description="Romshaf Multipurpose Venture: The ultimate sanctuary for premium artifacts and luxury services."
                />

                <Navbar />

                <main className="flex-grow pt-16">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/admin-signup" element={<AdminSignup />} />
                    <Route path="/admin-login" element={<AdminLogin />} />
                    <Route path="/contact" element={<Contact />} />

                    <Route path="/shop" element={<ProductGallery />} />
                    <Route path="/products" element={<ProductGallery />} />
                    <Route path="/product/:id" element={<ProductDetail />} />

                    <Route element={<ProtectedRoute />}>
                      <Route path="/account" element={<Account />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/orders" element={<Orders />} />
                      <Route path="/order-success" element={<OrderSuccess />} />
                      <Route path="/payment-history" element={<PaymentHistory />} />
                      <Route path="/payment/callback" element={<PaymentCallback />} />
                      <Route path="/payment-success" element={<PaymentSuccess />} />
                      <Route path="/private-events" element={<PrivateEvents />} />
                    </Route>

                    <Route path="/admin" element={<AdminRoute />}>
                      <Route index element={<AdminDashboard />} />
                      <Route path="dashboard" element={<AdminDashboard />} />
                      <Route path="orders" element={<AdminOrders />} />
                      <Route path="logistics" element={<AdminLogistics />} />
                      <Route path="whispers" element={<WhisperVault />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>

                <Footer />
              </div>
            </CartProvider>
          </AuthProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </HelmetProvider>
  );
}