import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, Package, Calendar, Clock, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useI18n } from '../context/I18nContext';
import DeliveryCalendar from '../components/DeliveryCalendar';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, deliverySlot, setDeliverySlot } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useI18n();
  const navigate = useNavigate();

  const hasSubscription = items.some((i) => i.isSubscription);

  const handleRemove = (productId: string) => {
    removeFromCart(productId);
    showToast(t('toast.removedFromCart'), 'info');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center py-12 transition-colors duration-300">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-10 h-10 text-slate-400" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">{t('cart.empty')}</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">{t('cart.emptyDesc')}</p>
          <Link to="/urunler" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25">
            <span>{t('cart.shopNow')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">{t('cart.title')}</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-4 sm:p-5 shadow-sm"
                >
                  <div className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base line-clamp-2">{item.name}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.weight}</p>
                          {item.isSubscription && (
                            <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-[11px] font-bold rounded-lg">
                              <Calendar className="w-3 h-3" />
                              {lang === 'tr' ? `Abonelik (${item.subscriptionPlan === '3-month' ? '3 Ay' : '1 Yıl'})` : `Subscription (${item.subscriptionPlan === '3-month' ? '3 Mo' : '1 Yr'})`}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => handleRemove(item.productId)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-lg">
                          <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-l-lg transition-colors">
                            <Minus className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                          </button>
                          <span className="w-8 text-center text-sm font-extrabold text-slate-900 dark:text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-r-lg transition-colors">
                            <Plus className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                          </button>
                        </div>

                        <div className="text-right">
                          {item.isSubscription && item.subscriptionDiscount ? (
                            <div>
                              <span className="text-sm font-extrabold text-primary-600 dark:text-primary-400">
                                {(item.price * item.quantity).toLocaleString('tr-TR')} ₺
                              </span>
                              <span className="text-xs text-slate-400 dark:text-slate-500 block">{t('pd.perMonth')}</span>
                            </div>
                          ) : (
                            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                              {(item.price * item.quantity).toLocaleString('tr-TR')} ₺
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="mt-8">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <Truck className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('cart.deliveryTime')}</h2>
              </div>
              <DeliveryCalendar
                selectedDate={deliverySlot?.date || null}
                selectedTime={deliverySlot?.timeSlot || null}
                onSelectDate={(date) => setDeliverySlot({ date, timeSlot: deliverySlot?.timeSlot || '' })}
                onSelectTime={(time) => setDeliverySlot({ date: deliverySlot?.date || '', timeSlot: time })}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 space-y-4 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('cart.orderSummary')}</h2>

              <div className="space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">{t('cart.subtotal')}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{totalPrice.toLocaleString('tr-TR')} ₺</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">{t('cart.shipping')}</span>
                  <span className="font-bold text-green-600 dark:text-green-400">{t('cart.free')}</span>
                </div>
                {hasSubscription && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{t('cart.subDiscount')}</span>
                    <span className="font-bold text-primary-600 dark:text-primary-400">{t('cart.applied')}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{t('cart.total')}</span>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">{totalPrice.toLocaleString('tr-TR')} ₺</span>
                </div>
                {hasSubscription && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-right">{t('cart.subNote')}</p>
                )}
              </div>

              {deliverySlot?.date && deliverySlot?.timeSlot ? (
                <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3 flex items-start gap-2">
                  <Clock className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                  <div className="text-xs text-primary-700 dark:text-primary-300">
                    <p className="font-bold">{t('cart.deliveryAt')}</p>
                    <p>
                      {new Date(deliverySlot.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long' })}{' '}
                      - {deliverySlot.timeSlot}
                    </p>
                  </div>
                </div>
              ) : null}

              <button
                onClick={() => navigate('/odeme')}
                disabled={!deliverySlot?.date || !deliverySlot?.timeSlot}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary-500 hover:bg-primary-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-primary-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{t('cart.checkout')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link to="/urunler" className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Package className="w-4 h-4" />
                <span>{t('cart.continue')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
