import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'sonner';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { CartProvider } from './hooks/useCart.jsx';
import { CurrencyProvider } from './contexts/CurrencyContext.jsx';
import AdminProtectedRoute from './components/AdminProtectedRoute.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import CurrencySelectionPopup from './components/CurrencySelectionPopup.jsx';

import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import GemstoneProductsPage from './pages/GemstoneProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderConfirmationPage from './pages/OrderConfirmationPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import RefundPolicyPage from './pages/RefundPolicyPage.jsx';
import ShippingPolicyPage from './pages/ShippingPolicyPage.jsx';
import TermsOfServicePage from './pages/TermsOfServicePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AboutPage from './pages/AboutPage.jsx';

import AdminLoginPage from './pages/AdminLoginPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminProductsPage from './pages/AdminProductsPage.jsx';
import AdminOrdersPage from './pages/AdminOrdersPage.jsx';
import AdminCustomersPage from './pages/AdminCustomersPage.jsx';
import AdminSettingsPage from './pages/AdminSettingsPage.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CurrencyProvider>
          <CartProvider>
            <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
              <Header />
              <CurrencySelectionPopup />
              <main className="flex-grow">
                <Routes>
                  {/* Public Storefront Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/jewellery" element={<ProductsPage />} />
                  <Route path="/gemstones" element={<GemstoneProductsPage />} />
                  
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/categories" element={<GemstoneProductsPage />} />
                  
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                  
                  {/* Static Pages */}
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/refund-policy" element={<RefundPolicyPage />} />
                  <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
                  <Route path="/terms-of-service" element={<TermsOfServicePage />} />
                  <Route path="/terms" element={<TermsOfServicePage />} />
                  
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                  
                  {/* Customer Dashboard */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  } />
                  
                  {/* Admin Portal Authentication */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  
                  {/* Unified Admin Portal Routes */}
                  <Route path="/admin" element={
                    <AdminProtectedRoute>
                      <AdminDashboard />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/admin/dashboard" element={
                    <AdminProtectedRoute>
                      <AdminDashboard />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/admin/products" element={
                    <AdminProtectedRoute>
                      <AdminProductsPage />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/admin/orders" element={
                    <AdminProtectedRoute>
                      <AdminOrdersPage />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/admin/customers" element={
                    <AdminProtectedRoute>
                      <AdminCustomersPage />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/admin/settings" element={
                    <AdminProtectedRoute>
                      <AdminSettingsPage />
                    </AdminProtectedRoute>
                  } />
                  
                  {/* Fallback Route */}
                  <Route path="*" element={
                    <div className="p-24 text-center flex flex-col items-center justify-center min-h-[60vh] bg-background">
                      <h1 className="text-6xl font-serif font-bold text-foreground mb-6">404</h1>
                      <p className="text-muted-foreground mb-8 text-lg font-medium">The page you're looking for doesn't exist.</p>
                      <a href="/" className="text-primary hover:text-primary/80 font-bold uppercase tracking-widest text-sm transition-colors">Return to Home</a>
                    </div>
                  } />
                </Routes>
              </main>
              <Footer />
            </div>
            <Toaster position="top-center" richColors closeButton />
          </CartProvider>
        </CurrencyProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;