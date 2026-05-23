import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Truck, Shield, Check, ChevronRight, Minus, Plus, RotateCcw, Calendar } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useI18n } from '../context/I18nContext';
import { motion } from 'framer-motion';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useI18n();
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<'once' | 'subscription'>('once');
  const [subscriptionPlan, setSubscriptionPlan] = useState<'3-month' | '1-year'>('3-month');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-500 dark:text-slate-400">{lang === 'tr' ? 'Ürün bulunamadı.' : 'Product not found.'}</p>
          <Link to="/urunler" className="text-primary-500 hover:underline mt-2 inline-block font-bold">
            {t('prod.seeAll')}
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const subscriptionDiscount = subscriptionPlan === '3-month' ? 0.1 : 0.15;
  const subscriptionPrice = Math.round(product.price * (1 - subscriptionDiscount));

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: purchaseType === 'subscription' ? subscriptionPrice : product.price,
      image: product.image,
      weight: product.weight,
      isSubscription: purchaseType === 'subscription',
      subscriptionPlan: purchaseType === 'subscription' ? subscriptionPlan : undefined,
      subscriptionDiscount: purchaseType === 'subscription' ? subscriptionDiscount : undefined,
    });
    setAdded(true);
    showToast(t('toast.addedToCart'), 'success');
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <Link to="/" className="hover:text-primary-500 transition-colors font-medium">{t('pd.breadcrumbHome')}</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/urunler" className="hover:text-primary-500 transition-colors font-medium">{t('pd.breadcrumbProducts')}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 dark:text-white font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/80 shadow-sm"
          >
            <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-[11px] font-extrabold uppercase tracking-wider rounded-lg">
                  {product.brand}
                </span>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[11px] font-bold rounded-lg">
                  {product.subcategory}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
                <span className="text-sm text-slate-400 dark:text-slate-500">({product.reviewCount} {t('prod.reviews')})</span>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">{product.description}</p>

            <div className="grid grid-cols-2 gap-2">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Purchase Type */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 space-y-4 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">{t('pd.purchaseOption')}</h3>

              <div className="space-y-3">
                <button
                  onClick={() => setPurchaseType('once')}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${
                    purchaseType === 'once'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${purchaseType === 'once' ? 'border-primary-500' : 'border-slate-300 dark:border-slate-600'}`}>
                      {purchaseType === 'once' && <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />}
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{t('pd.once')}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t('pd.onceDesc')}</p>
                    </div>
                  </div>
                  <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {product.price.toLocaleString('tr-TR')} ₺
                  </span>
                </button>

                <button
                  onClick={() => setPurchaseType('subscription')}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${
                    purchaseType === 'subscription'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${purchaseType === 'subscription' ? 'border-primary-500' : 'border-slate-300 dark:border-slate-600'}`}>
                      {purchaseType === 'subscription' && <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />}
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{t('pd.subscribe')}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t('pd.subscribeDesc')}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-primary-600 dark:text-primary-400">
                      {subscriptionPrice.toLocaleString('tr-TR')} ₺
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 block">{t('pd.perMonth')}</span>
                  </div>
                </button>
              </div>

              {purchaseType === 'subscription' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-3">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('pd.subDuration')}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSubscriptionPlan('3-month')}
                      className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                        subscriptionPlan === '3-month'
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{t('pd.3month')}</p>
                      <p className="text-sm text-primary-600 dark:text-primary-400 font-extrabold">{t('pd.3monthDiscount')}</p>
                      <div className="flex items-center justify-center gap-1 mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3 h-3" />
                        <span>{t('pd.monthlySameDay')}</span>
                      </div>
                    </button>
                    <button
                      onClick={() => setSubscriptionPlan('1-year')}
                      className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                        subscriptionPlan === '1-year'
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{t('pd.1year')}</p>
                      <p className="text-sm text-primary-600 dark:text-primary-400 font-extrabold">{t('pd.1yearDiscount')}</p>
                      <div className="flex items-center justify-center gap-1 mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3 h-3" />
                        <span>{t('pd.monthlySameDay')}</span>
                      </div>
                    </button>
                  </div>
                  <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 flex items-start gap-2">
                    <RotateCcw className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">{t('pd.autoRenew')}</p>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-l-xl transition-colors">
                  <Minus className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </button>
                <span className="w-12 text-center font-extrabold text-slate-900 dark:text-white">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-r-xl transition-colors">
                  <Plus className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </button>
              </div>

              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all duration-200 ${
                  added
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                    : 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40'
                }`}
              >
                {added ? <><Check className="w-5 h-5" /><span>{t('prod.added')}</span></> : <><ShoppingCart className="w-5 h-5" /><span>{t('prod.addToCart')}</span></>}
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, text: t('pd.trustDelivery') },
                { icon: Shield, text: t('pd.trustOriginal') },
                { icon: RotateCcw, text: t('pd.trustReturn') },
              ].map((badge) => (
                <div key={badge.text} className="flex flex-col items-center gap-1.5 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm">
                  <badge.icon className="w-5 h-5 text-primary-500" />
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 text-center leading-tight">{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">{t('pd.related')}</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
