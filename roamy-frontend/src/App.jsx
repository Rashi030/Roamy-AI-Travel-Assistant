import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { PackageProvider } from './contexts/PackageContext';

// Layout Components
import Layout from './components/layout/Layout';

// Page Components
import Home from './pages/Home';
import Packages from './pages/Packages';
import PackageDetail from './pages/PackageDetail';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PaymentPage from './pages/PaymentPage';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import AdminPage from './pages/AdminPage';
import AdminLogin from './pages/AdminLogin';
import TravelAssistant from './pages/TravelAssistant';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Protected Route Component
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PackageProvider>
          <CartProvider>
            <WishlistProvider>
              <Routes>
                {/* All Routes - Inside PackageProvider */}
                <Route path="/*" element={
                  <Routes>
                    {/* Admin Routes - Outside Layout */}
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    
                    {/* All Other Routes - Inside Layout */}
                    <Route path="/*" element={
                      <Layout>
                        <Routes>
                      {/* Public Routes */}
                      <Route path="/" element={<Home />} />
                      <Route path="/packages" element={<Packages />} />
                      <Route path="/packages/:id" element={<PackageDetail />} />
                      <Route path="/services" element={<Services />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                      
                      {/* Protected Routes */}
                      <Route path="/profile" element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      } />
                      <Route path="/cart" element={
                        <ProtectedRoute>
                          <Cart />
                        </ProtectedRoute>
                      } />
                      <Route path="/wishlist" element={
                        <ProtectedRoute>
                          <Wishlist />
                        </ProtectedRoute>
                      } />
                      <Route path="/checkout" element={
                        <ProtectedRoute>
                          <Checkout />
                        </ProtectedRoute>
                      } />
                      <Route path="/payment" element={
                        <ProtectedRoute>
                          <PaymentPage />
                        </ProtectedRoute>
                      } />
                      <Route path="/orders" element={
                        <ProtectedRoute>
                          <Orders />
                        </ProtectedRoute>
                      } />
                      <Route path="/orders/:id" element={
                        <ProtectedRoute>
                          <OrderDetail />
                        </ProtectedRoute>
                      } />
                      <Route path="/travel-assistant" element={
                        <ProtectedRoute>
                          <TravelAssistant />
                        </ProtectedRoute>
                      } />
                      <Route path="/dashboard" element={<Dashboard />} />
                      
                      {/* 404 Route */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Layout>
                } />
                  </Routes>
                } />
              </Routes>
            </WishlistProvider>
          </CartProvider>
        </PackageProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;






