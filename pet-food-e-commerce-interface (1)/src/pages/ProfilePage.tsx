import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, Calendar, MapPin, LogOut, Truck, Check, Clock, X, Plus, RotateCcw, Pause, Play, Trash2, Cat, Dog, Heart, Award, Star, Repeat } from 'lucide-react';
import { useAuth, getNextLevelPoints } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useI18n } from '../context/I18nContext';
import { motion, AnimatePresence } from 'framer-motion';

type TabType = 'orders' | 'subscriptions' | 'addresses' | 'pets';

const levelConfig: Record<string, { color: string; bg: string; icon: typeof Star; next: string }> = {
  bronze: { color: 'text-amber-700', bg: 'bg-amber-100', icon: Star, next: 'silver' },
  silver: { color: 'text-slate-600', bg: 'bg-slate-200', icon: Award, next: 'gold' },
  gold: { color: 'text-amber-500', bg: 'bg-amber-100', icon: Award, next: 'platinum' },
  platinum: { color: 'text-purple-600', bg: 'bg-purple-100', icon: Award, next: 'platinum' },
};

const levelNamesTR: Record<string, string> = { bronze: 'Bronz', silver: 'Gümüş', gold: 'Altın', platinum: 'Platin' };
const levelNamesEN: Record<string, string> = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold', platinum: 'Platinum' };

export default function ProfilePage() {
  const { user, isLoggedIn, logout, addAddress, removeAddress, addLoyaltyPoints } = useAuth();
  const { addToCart, setDeliverySlot } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('orders');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({ title: '', fullName: '', address: '', city: '', district: '', phone: '' });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center py-12 transition-colors duration-300">
        <div className="text-center">
          <p className="text-xl text-slate-500 dark:text-slate-400 mb-4">{lang === 'tr' ? 'Giriş yapmanız gerekiyor.' : 'You need to login.'}</p>
          <button onClick={() => navigate('/giris')} className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25">
            {t('co.login')}
          </button>
        </div>
      </div>
    );
  }

  const loyaltyLevel = user?.loyaltyLevel || 'bronze';
  const loyaltyPoints = user?.loyaltyPoints || 0;
  const nextLevelPoints = getNextLevelPoints(loyaltyLevel);
  const prevLevelPoints = loyaltyLevel === 'bronze' ? 0 : loyaltyLevel === 'silver' ? 1000 : loyaltyLevel === 'gold' ? 2500 : 5000;
  const progressPercent = Math.min(100, ((loyaltyPoints - prevLevelPoints) / (nextLevelPoints - prevLevelPoints)) * 100);
  const levelConfigData = levelConfig[loyaltyLevel];
  const LevelIcon = levelConfigData.icon;
  const levelName = lang === 'tr' ? levelNamesTR[loyaltyLevel] : levelNamesEN[loyaltyLevel];

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(newAddress);
    showToast(t('toast.addressAdded'), 'success');
    setShowAddAddress(false);
    setNewAddress({ title: '', fullName: '', address: '', city: '', district: '', phone: '' });
  };

  const handleRemoveAddress = (id: string) => {
    removeAddress(id);
    showToast(t('toast.addressRemoved'), 'info');
  };

  const handleRepeatOrder = (order: NonNullable<typeof user>['orders'][0]) => {
    order.items.forEach((item) => {
      addToCart({
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        weight: '',
        isSubscription: false,
      });
    });
    if (order.deliverySlot) {
      setDeliverySlot(order.deliverySlot);
    }
    addLoyaltyPoints(50);
    showToast(t('toast.orderRepeated'), 'success');
    navigate('/sepet');
  };

  const getDaysRemaining = (pet: NonNullable<typeof user>['pets'][0]) => {
    if (pet.foodConsumptionPerDay <= 0) return 0;
    return Math.floor(pet.currentFoodStock / pet.foodConsumptionPerDay);
  };

  const getFoodProgress = (pet: NonNullable<typeof user>['pets'][0]) => {
    const days = getDaysRemaining(pet);
    const maxDays = 30;
    return Math.min(100, (days / maxDays) * 100);
  };

  const getFoodProgressColor = (days: number) => {
    if (days <= 3) return 'bg-red-500';
    if (days <= 7) return 'bg-amber-500';
    return 'bg-green-500';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <Check className="w-4 h-4 text-green-500" />;
      case 'shipped': return <Truck className="w-4 h-4 text-blue-500" />;
      case 'processing': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'cancelled': return <X className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusText = (status: string) => {
    const map: Record<string, string> = {
      delivered: t('status.delivered'), shipped: t('status.shipped'),
      processing: t('status.processing'), cancelled: t('status.cancelled'),
      active: t('status.active'), paused: t('status.paused'),
    };
    return map[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'shipped': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'processing': return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300';
      case 'cancelled': return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      default: return 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400';
    }
  };

  const getSubscriptionStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'paused': return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300';
      case 'cancelled': return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      default: return 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400';
    }
  };

  const tabs = [
    { id: 'orders' as TabType, label: t('prof.orders'), icon: Package },
    { id: 'subscriptions' as TabType, label: t('prof.subscriptions'), icon: Calendar },
    { id: 'pets' as TabType, label: t('prof.pets'), icon: Heart },
    { id: 'addresses' as TabType, label: t('prof.addresses'), icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Profile Header with Loyalty */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{user?.name}</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{user?.phone}</p>
              </div>
            </div>
            <button onClick={() => { logout(); showToast(t('toast.logoutSuccess'), 'info'); navigate('/'); }} className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t('prof.logout')}</span>
            </button>
          </div>

          {/* Loyalty Bar */}
          <div className="mt-6 p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700/50 dark:to-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg ${levelConfigData.bg} flex items-center justify-center`}>
                  <LevelIcon className={`w-4 h-4 ${levelConfigData.color}`} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">{t('prof.loyaltyTitle')}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {levelName} Seviye · {loyaltyPoints} {t('prof.loyaltyPoints')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">{t('prof.loyaltyDesc')}</p>
                <p className="text-sm font-bold text-primary-600 dark:text-primary-400">
                  {nextLevelPoints - loyaltyPoints} {t('prof.loyaltyPoints')}
                </p>
              </div>
            </div>
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  loyaltyLevel === 'bronze' ? 'bg-amber-600' :
                  loyaltyLevel === 'silver' ? 'bg-slate-400' :
                  loyaltyLevel === 'gold' ? 'bg-amber-400' : 'bg-purple-500'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-slate-400 dark:text-slate-500">{prevLevelPoints}</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500">{nextLevelPoints}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* ORDERS */}
          {activeTab === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              {user?.orders.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-12 text-center shadow-sm">
                  <Package className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-500 dark:text-slate-400">{t('prof.noOrders')}</p>
                </div>
              ) : (
                user?.orders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm font-extrabold text-slate-900 dark:text-white">{order.id}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(order.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                        {order.deliverySlot && (
                          <p className="text-xs text-primary-600 dark:text-primary-400 mt-0.5 flex items-center gap-1">
                            <Truck className="w-3 h-3" />
                            {new Date(order.deliverySlot.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long' })} · {order.deliverySlot.timeSlot}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          {getStatusText(order.status)}
                        </span>
                        {order.status === 'delivered' && (
                          <button
                            onClick={() => handleRepeatOrder(order)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                          >
                            <Repeat className="w-3 h-3" />
                            {t('prof.repeatOrder')}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">{item.name} x{item.quantity}</span>
                          <span className="font-bold text-slate-900 dark:text-white">{(item.price * item.quantity).toLocaleString('tr-TR')} ₺</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-700 mt-3 pt-3 flex justify-between">
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{t('cart.total')}</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">{order.total.toLocaleString('tr-TR')} ₺</span>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {/* SUBSCRIPTIONS */}
          {activeTab === 'subscriptions' && (
            <motion.div key="subscriptions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              {user?.subscriptions.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-12 text-center shadow-sm">
                  <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-500 dark:text-slate-400">{t('prof.noSubs')}</p>
                </div>
              ) : (
                user?.subscriptions.map((sub) => (
                  <div key={sub.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{sub.productName}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{sub.id}</p>
                      </div>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${getSubscriptionStatusColor(sub.status)}`}>
                        {sub.status === 'active' ? <Play className="w-3 h-3" /> : sub.status === 'paused' ? <Pause className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        {getStatusText(sub.status)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{t('prof.plan')}</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{sub.plan === '3-month' ? (lang === 'tr' ? '3 Aylık' : '3 Months') : (lang === 'tr' ? '1 Yıllık' : '1 Year')}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{t('prof.monthlyFee')}</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{sub.monthlyPrice.toLocaleString('tr-TR')} ₺</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{t('prof.startDate')}</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{new Date(sub.startDate).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US')}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{t('prof.nextDelivery')}</p>
                        <p className="text-sm font-bold text-primary-600 dark:text-primary-400">{new Date(sub.nextDelivery).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US')}</p>
                      </div>
                    </div>
                    <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3 flex items-start gap-2">
                      <RotateCcw className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                      <div className="text-xs text-primary-700 dark:text-primary-300">
                        <p className="font-bold">{t('prof.autoRenew')}</p>
                        <p>{t('prof.autoRenewDesc').replace('{day}', String(sub.deliveryDay)).replace('{time}', sub.deliveryTime)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {/* PETS */}
          {activeTab === 'pets' && (
            <motion.div key="pets" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              {user?.pets.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-12 text-center shadow-sm">
                  <Heart className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-500 dark:text-slate-400">{t('prof.noPets')}</p>
                </div>
              ) : (
                user?.pets.map((pet) => {
                  const daysRemaining = getDaysRemaining(pet);
                  const progress = getFoodProgress(pet);
                  const progressColor = getFoodProgressColor(daysRemaining);
                  return (
                    <div key={pet.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 shadow-sm">
                      <div className="flex items-start gap-4">
                        <div className="relative shrink-0">
                          <img src={pet.image} alt={pet.name} className="w-20 h-20 rounded-2xl object-cover" />
                          <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 flex items-center justify-center">
                            {pet.type === 'cat' ? <Cat className="w-3.5 h-3.5 text-orange-500" /> : <Dog className="w-3.5 h-3.5 text-blue-500" />}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{pet.name}</h3>
                              <p className="text-sm text-slate-500 dark:text-slate-400">{pet.breed} · {pet.age} {lang === 'tr' ? 'yaşında' : 'years old'} · {pet.weight} kg</p>
                            </div>
                          </div>

                          {/* Food Progress Bar */}
                          <div className="mt-4">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{t('prof.foodRemaining')}</span>
                              <span className={`text-xs font-extrabold ${daysRemaining <= 3 ? 'text-red-500' : daysRemaining <= 7 ? 'text-amber-500' : 'text-green-600 dark:text-green-400'}`}>
                                {daysRemaining} {t('prof.days')}
                              </span>
                            </div>
                            <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${progressColor}`}
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                              />
                            </div>
                            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                              {pet.currentFoodStock}g / {pet.foodConsumptionPerDay}g {lang === 'tr' ? 'günlük tüketim' : 'daily consumption'}
                            </p>
                          </div>

                          {pet.allergies.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {pet.allergies.map((allergy) => (
                                <span key={allergy} className="px-2 py-0.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[11px] font-bold rounded-md">
                                  {allergy}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </motion.div>
          )}

          {/* ADDRESSES */}
          {activeTab === 'addresses' && (
            <motion.div key="addresses" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              <button onClick={() => setShowAddAddress(!showAddAddress)} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl text-slate-600 dark:text-slate-400 hover:border-primary-500 hover:text-primary-500 transition-colors font-bold">
                <Plus className="w-5 h-5" />
                <span>{t('prof.addAddress')}</span>
              </button>

              <AnimatePresence>
                {showAddAddress && (
                  <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} onSubmit={handleAddAddress} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 space-y-3 overflow-hidden shadow-sm">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">{t('prof.addAddress')}</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder={t('prof.addressTitle')} value={newAddress.title} onChange={(e) => setNewAddress({ ...newAddress, title: e.target.value })} className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" required />
                      <input type="text" placeholder={t('prof.fullName')} value={newAddress.fullName} onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })} className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" required />
                    </div>
                    <input type="text" placeholder={t('prof.address')} value={newAddress.address} onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" required />
                    <div className="grid grid-cols-3 gap-3">
                      <input type="text" placeholder={t('prof.district')} value={newAddress.district} onChange={(e) => setNewAddress({ ...newAddress, district: e.target.value })} className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" required />
                      <input type="text" placeholder={t('prof.city')} value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" required />
                      <input type="tel" placeholder={t('reg.phone')} value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" required />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setShowAddAddress(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-colors">{t('prof.cancel')}</button>
                      <button type="submit" className="flex-1 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors">{t('prof.save')}</button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {user?.addresses.map((addr) => (
                <div key={addr.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{addr.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{addr.fullName}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{addr.address}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{addr.district}, {addr.city}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{addr.phone}</p>
                      </div>
                    </div>
                    <button onClick={() => handleRemoveAddress(addr.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
