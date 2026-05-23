import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingCart, User, Package, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { motion } from 'framer-motion';

export default function MobileNav() {
  const { totalItems } = useCart();
  const { isLoggedIn } = useAuth();
  const { t } = useI18n();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: t('nav.home'), path: '/' },
    { icon: Package, label: t('nav.products'), path: '/urunler' },
    { icon: ShoppingCart, label: t('cart.title'), path: '/sepet', badge: totalItems },
    { icon: Heart, label: 'Fav', path: '#' },
    { icon: User, label: t('nav.profile'), path: isLoggedIn ? '/profil' : '/giris' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-700/80 pb-[env(safe-area-inset-bottom)] transition-colors duration-300">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className="relative flex flex-col items-center justify-center gap-0.5 w-16 py-1"
            >
              <div className="relative">
                <item.icon
                  className={`w-[18px] h-[18px] transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-500'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                {item.badge && item.badge > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-4 h-4 bg-accent-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-primary-500'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="mobileNavIndicator"
                  className="absolute -bottom-0 w-6 h-0.5 bg-primary-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
