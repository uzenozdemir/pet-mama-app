import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <I18nProvider>
          <AuthProvider>
            <CartProvider>
              <ToastProvider>
                <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
                  <Header />
                  <main className="pb-20 md:pb-0">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/urunler" element={<ProductsPage />} />
                      <Route path="/urun/:id" element={<ProductDetailPage />} />
                      <Route path="/sepet" element={<CartPage />} />
                      <Route path="/odeme" element={<CheckoutPage />} />
                      <Route path="/giris" element={<LoginPage />} />
                      <Route path="/kayit" element={<RegisterPage />} />
                      <Route path="/profil" element={<ProfilePage />} />
                    </Routes>
                  </main>
                  <div className="hidden md:block">
                    <Footer />
                  </div>
                  <MobileNav />
                </div>
              </ToastProvider>
            </CartProvider>
          </AuthProvider>
        </I18nProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
