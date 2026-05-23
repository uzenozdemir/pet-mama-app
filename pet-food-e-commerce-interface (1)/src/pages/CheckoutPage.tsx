import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, Check, Truck, Shield, Calendar, Clock, AlertCircle, RotateCcw, Heart, PawPrint } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'framer-motion';

const DONATION_PRODUCT_ID = 'donation-street';
const DONATION_AMOUNT = 15;

export default function CheckoutPage() {
  const { items, totalPrice, deliverySlot, clearCart, addToCart, removeFromCart } = useCart();
  const { user, isLoggedIn, addOrder, addSubscription, addLoyaltyPoints } = useAuth();
  const { showToast } = useToast();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [donationEnabled, setDonationEnabled] = useState(false);

  const hasSubscription = items.some((i) => i.isSubscription);
  const hasDonation = items.some((i) => i.productId === DONATION_PRODUCT_ID);

  // Sync donation state with cart
  useEffect(() => {
    setDonationEnabled(hasDonation);
  }, [hasDonation]);

  const toggleDonation = () => {
    if (hasDonation) {
      removeFromCart(DONATION_PRODUCT_ID);
      showToast(lang === 'tr' ? 'Bağış kaldırıldı' : 'Donation removed', 'info');
    } else {
      addToCart({
        productId: DONATION_PRODUCT_ID,
        name: lang === 'tr' ? 'Sokak Hayvanlarına 1 Kap Mama' : '1 Bowl Food for Street Animals',
        price: DONATION_AMOUNT,
        image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&h=400&fit=crop',
        weight: 'Bağış',
        isSubscription: false,
      });
      showToast(lang === 'tr' ? 'Bağış eklendi, teşekkürler!' : 'Donation added, thank you!', 'success');
    }
  };

  const handleComplete = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));

    addOrder({
      date: new Date().toISOString().split('T')[0],
      status: 'processing',
      total: totalPrice,
      items: items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        productId: i.productId,
        image: i.image,
      })),
      deliverySlot: deliverySlot || undefined,
    });

    addLoyaltyPoints(Math.floor(totalPrice / 10));

    items.filter((i) => i.isSubscription).forEach((item) => {
      const deliveryDate = new Date(deliverySlot!.date);
      addSubscription({
        productName: item.name,
        plan: item.subscriptionPlan!,
        startDate: deliverySlot!.date,
        nextDelivery: deliverySlot!.date,
        deliveryDay: deliveryDate.getDate(),
        deliveryTime: deliverySlot!.timeSlot,
        status: 'active',
        monthlyPrice: item.price,
      });
    });

    setProcessing(false);
    setSuccess(true);
    clearCart();
    showToast(lang === 'tr' ? 'Siparişiniz alındı! +Pati Puanı kazandınız.' : 'Order received! +Paw Points earned.', 'success');
  };

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center py-12 transition-colors duration-300">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">{t('co.successTitle')}</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-2">{t('co.successDesc')}</p>
          {hasDonation && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-rose-500 to-pink-600 rounded-xl p-4 mb-6 text-white">
              <div className="flex items-center gap-2 justify-center">
                <Heart className="w-5 h-5 fill-white" />
                <span className="font-bold text-sm">
                  {lang === 'tr' ? 'Sokak dostlarımıza mama bağışı için teşekkürler!' : 'Thank you for donating food to our street friends!'}
                </span>
              </div>
            </motion.div>
          )}
          {hasSubscription && (
            <p className="text-sm text-primary-600 dark:text-primary-400 mb-6">{t('co.subActive')}</p>
          )}
          <button onClick={() => navigate('/profil')} className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25">
            <span>{t('co.viewOrders')}</span>
          </button>
        </motion.div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center py-12 transition-colors duration-300">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-amber-600 dark:text-amber-400" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">{t('co.needLogin')}</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">{t('co.needLoginDesc')}</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/giris')} className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25">
              {t('co.login')}
            </button>
            <button onClick={() => navigate('/kayit')} className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-all">
              {t('co.register')}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const steps = [t('co.stepAddress'), t('co.stepPayment'), t('co.stepConfirm')];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">{t('co.title')}</h1>

        <div className="flex items-center gap-4 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-4 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold transition-colors ${
                step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-primary-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              }`}>
                {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-sm font-bold hidden sm:block ${step >= i + 1 ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>{s}</span>
              {i < 2 && <div className="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('co.deliveryAddress')}</h2>
            </div>
            {user?.addresses.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-500 dark:text-slate-400">{t('co.noAddress')}</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">{t('co.addAddressNote')}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {user?.addresses.map((addr) => (
                  <div key={addr.id} className="p-4 rounded-xl border-2 border-primary-500 bg-primary-50 dark:bg-primary-900/20">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{addr.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{addr.fullName}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{addr.address}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{addr.district}, {addr.city}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button onClick={() => setStep(2)} className="w-full py-3.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25">
              {t('co.continue')}
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('co.paymentMethod')}</h2>
            </div>
            <div className="space-y-3">
              {[
                { id: 'card', label: t('co.card'), icon: CreditCard },
                { id: 'cod', label: t('co.cod'), icon: Truck },
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                    paymentMethod === method.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-primary-500' : 'border-slate-300 dark:border-slate-600'}`}>
                    {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />}
                  </div>
                  <method.icon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  <span className="font-bold text-slate-900 dark:text-white">{method.label}</span>
                </button>
              ))}
            </div>
            {paymentMethod === 'card' && (
              <div className="space-y-3 mt-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">{t('co.cardName')}</label>
                  <input type="text" placeholder="Ad Soyad" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">{t('co.cardNumber')}</label>
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">{t('co.expiry')}</label>
                    <input type="text" placeholder="AA/YY" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">{t('co.cvc')}</label>
                    <input type="text" placeholder="123" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  </div>
                </div>
              </div>
            )}
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep(1)} className="flex-1 py-3.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-all">{t('co.back')}</button>
              <button onClick={() => setStep(3)} className="flex-1 py-3.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25">{t('co.continue')}</button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-primary-500" />
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('co.orderConfirm')}</h2>
              </div>

              {/* Order Summary */}
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">{t('co.orderSummary')}</h3>
                {items.filter((i) => i.productId !== DONATION_PRODUCT_ID).map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm py-1">
                    <span className="text-slate-600 dark:text-slate-400">{item.name} x{item.quantity}{item.isSubscription && <span className="text-primary-500 ml-1 font-bold">({lang === 'tr' ? 'Abonelik' : 'Subscription'})</span>}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{(item.price * item.quantity).toLocaleString('tr-TR')} ₺</span>
                  </div>
                ))}
                <div className="border-t border-slate-200 dark:border-slate-700 mt-2 pt-2 flex justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{t('cart.subtotal')}</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {items.filter((i) => i.productId !== DONATION_PRODUCT_ID).reduce((sum, i) => sum + i.price * i.quantity, 0).toLocaleString('tr-TR')} ₺
                  </span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">{t('co.deliveryInfo')}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(deliverySlot!.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mt-1">
                  <Clock className="w-4 h-4" />
                  <span>{deliverySlot!.timeSlot}</span>
                </div>
              </div>

              {/* 🐾 Street Animal Donation Card */}
              <motion.button
                onClick={toggleDonation}
                whileTap={{ scale: 0.98 }}
                className={`w-full relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 border-2 ${
                  donationEnabled
                    ? 'border-rose-400 bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 shadow-lg shadow-rose-500/10'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-rose-300 dark:hover:border-rose-700'
                }`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-200/30 to-pink-200/30 dark:from-rose-500/10 dark:to-pink-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                    donationEnabled
                      ? 'bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg shadow-rose-500/30'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}>
                    {donationEnabled ? (
                      <Heart className="w-7 h-7 text-white fill-white" />
                    ) : (
                      <PawPrint className="w-7 h-7 text-slate-400 dark:text-slate-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-extrabold text-base transition-colors ${
                      donationEnabled ? 'text-rose-700 dark:text-rose-300' : 'text-slate-900 dark:text-white'
                    }`}>
                      {lang === 'tr' ? 'Sokak Hayvanlarına 1 Kap Mama Bağışla' : 'Donate 1 Bowl of Food to Street Animals'}
                    </p>
                    <p className={`text-xs mt-0.5 transition-colors ${
                      donationEnabled ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'
                    }`}>
                      {lang === 'tr'
                        ? `Sadece ${DONATION_AMOUNT} ₺ ile bir sokak dostumuzu doyurabilirsin`
                        : `For just ${DONATION_AMOUNT} ₺, you can feed a street friend`}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <div className={`w-12 h-7 rounded-full p-0.5 transition-all duration-300 ${
                      donationEnabled ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-600'
                    }`}>
                      <motion.div
                        className="w-6 h-6 bg-white rounded-full shadow-md"
                        animate={{ x: donationEnabled ? 20 : 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </div>
                  </div>
                </div>
                {donationEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="relative mt-3 pt-3 border-t border-rose-200 dark:border-rose-800/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-rose-700 dark:text-rose-300">
                        {lang === 'tr' ? 'Bağış Tutarı' : 'Donation Amount'}
                      </span>
                      <span className="text-lg font-extrabold text-rose-600 dark:text-rose-400">
                        {DONATION_AMOUNT.toLocaleString('tr-TR')} ₺
                      </span>
                    </div>
                  </motion.div>
                )}
              </motion.button>

              {/* Subscription Info */}
              {hasSubscription && (
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-4 text-white shadow-lg shadow-primary-500/20">
                  <div className="flex items-start gap-3">
                    <RotateCcw className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-sm mb-1">{t('co.subInfo')}</h3>
                      <p className="text-sm text-white/90 leading-relaxed">
                        {lang === 'tr'
                          ? `Aboneliğiniz her ayın ${new Date(deliverySlot!.date).getDate()}. günü, saat ${deliverySlot!.timeSlot} arasında otomatik olarak yenilenecektir.`
                          : `Your subscription will automatically renew on the ${new Date(deliverySlot!.date).getDate()}th of each month between ${deliverySlot!.timeSlot}.`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Total */}
              <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-900 dark:text-white text-lg">{t('cart.total')}</span>
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalPrice.toLocaleString('tr-TR')} ₺</span>
                </div>
                {donationEnabled && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-rose-500 dark:text-rose-400 text-right mt-1 font-medium">
                    {lang === 'tr' ? '(Bağış dahil)' : '(Includes donation)'}
                  </motion.p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(2)} className="flex-1 py-3.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-all">{t('co.back')}</button>
                <button onClick={handleComplete} disabled={processing} className="flex-1 py-3.5 bg-primary-500 hover:bg-primary-600 disabled:bg-slate-400 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-500/25">
                  {processing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><span>{t('co.complete')}</span><Check className="w-4 h-4" /></>}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
