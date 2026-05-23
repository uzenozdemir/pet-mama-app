import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Headphones, RotateCcw, Star, Zap, Sparkles, X, Package } from 'lucide-react';
import { products, categories, brands } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import AIAssistant from '../components/AIAssistant';
import SkeletonCard from '../components/SkeletonCard';
import { useI18n } from '../context/I18nContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function HomePage() {
  const { t, lang } = useI18n();
  const [aiOpen, setAiOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [brandLoading, setBrandLoading] = useState(false);

  const featuredProducts = products.filter((p) => p.badge);
  const bestSellers = products.slice(0, 4);

  // Filter products by selected brand with loading simulation
  const [filteredByBrand, setFilteredByBrand] = useState<typeof products>([]);

  useEffect(() => {
    if (selectedBrand) {
      setBrandLoading(true);
      const timer = setTimeout(() => {
        setFilteredByBrand(products.filter((p) => p.brand === selectedBrand));
        setBrandLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setFilteredByBrand([]);
    }
  }, [selectedBrand]);

  const features = [
    { icon: Truck, title: t('feat.scheduledDelivery'), desc: t('feat.scheduledDeliveryDesc') },
    { icon: Shield, title: t('feat.vetApproved'), desc: t('feat.vetApprovedDesc') },
    { icon: Headphones, title: t('feat.support'), desc: t('feat.supportDesc') },
    { icon: RotateCcw, title: t('feat.easyReturn'), desc: t('feat.easyReturnDesc') },
  ];

  return (
    <div className="min-h-screen">
      {/* AI Assistant Button - Floating */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setAiOpen(true)}
        className="fixed bottom-24 md:bottom-8 right-4 z-40 flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-xl shadow-violet-500/30 transition-all hover:scale-105 active:scale-95"
      >
        <Sparkles className="w-5 h-5" />
        <span className="hidden sm:inline">{t('ai.button')}</span>
      </motion.button>

      <AIAssistant isOpen={aiOpen} onClose={() => setAiOpen(false)} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 transition-colors duration-300">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-300/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-bold mb-6 shadow-sm">
                <Zap className="w-4 h-4" />
                <span>{t('hero.badge')}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
                {t('hero.title')}{' '}
                <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
                  {t('hero.highlight')}
                </span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-lg leading-relaxed">
                {t('hero.desc')}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/urunler" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 transition-all hover:scale-105 active:scale-95">
                  <span>{t('hero.shopNow')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => setAiOpen(true)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-xl shadow-violet-500/25 transition-all hover:scale-105 active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t('ai.button')}</span>
                </button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative hidden lg:block">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=500&fit=crop" alt="Happy pets" className="rounded-3xl shadow-2xl shadow-primary-500/10" />
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-xl border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Star className="w-5 h-5 text-green-600 dark:text-green-400 fill-green-600 dark:fill-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">4.9/5</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t('hero.rating')}</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-xl border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <Truck className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">{t('cart.free')}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t('hero.freeDelivery')}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{feature.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">{t('cat.title')}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">{t('cat.desc')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <CategoryCard key={cat.id} {...cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{t('prod.featured')}</h2>
              <p className="text-slate-600 dark:text-slate-400">{t('prod.featuredDesc')}</p>
            </div>
            <Link to="/urunler" className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors">
              <span>{t('prod.seeAll')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{t('prod.bestsellers')}</h2>
              <p className="text-slate-600 dark:text-slate-400">{t('prod.bestsellersDesc')}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Brands - INTERACTIVE */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">{t('brand.title')}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">{t('brand.desc')}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {brands.map((brand, i) => {
              const isSelected = selectedBrand === brand.name;
              return (
                <motion.button
                  key={brand.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedBrand(brand.name)}
                  className={`relative bg-white dark:bg-slate-800 rounded-2xl p-5 border-2 flex flex-col items-center gap-3 shadow-sm transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-primary-500 shadow-xl shadow-primary-500/20 ring-2 ring-primary-500/20'
                      : 'border-slate-200/80 dark:border-slate-700/80 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl ${brand.color} flex items-center justify-center text-white font-extrabold text-lg shadow-lg`}>
                    {brand.logo}
                  </div>
                  <span className={`font-bold text-sm ${isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-slate-900 dark:text-white'}`}>
                    {brand.name}
                  </span>
                  {isSelected && (
                    <motion.div
                      layoutId="brandSelected"
                      className="absolute -top-2 -right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center shadow-md"
                    >
                      <Star className="w-3 h-3 text-white fill-white" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Brand Filtered Products */}
          <AnimatePresence mode="wait">
            {selectedBrand && (
              <motion.div
                key={selectedBrand}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-12"
              >
                {/* Filter Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${brands.find((b) => b.name === selectedBrand)?.color} flex items-center justify-center text-white font-bold shadow-md`}>
                      {brands.find((b) => b.name === selectedBrand)?.logo}
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        {selectedBrand}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {filteredByBrand.length} {lang === 'tr' ? 'ürün bulundu' : 'products found'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedBrand(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
                  >
                    <X className="w-4 h-4" />
                    <span>{lang === 'tr' ? 'Filtreyi Temizle' : 'Clear Filter'}</span>
                  </button>
                </div>

                {/* Products Grid or Skeleton or Empty State */}
                {brandLoading ? (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    <SkeletonCard count={4} />
                  </div>
                ) : filteredByBrand.length > 0 ? (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {filteredByBrand.map((product, i) => (
                      <ProductCard key={product.id} product={product} index={i} />
                    ))}
                  </div>
                ) : (
                  /* Empty State */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-12 text-center shadow-sm"
                  >
                    <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center mx-auto mb-5">
                      <Package className="w-10 h-10 text-amber-500" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                      {lang === 'tr' ? 'Çok Yakında!' : 'Coming Soon!'}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
                      {lang === 'tr'
                        ? `Bu markaya ait ürünler çok yakında stoklarımızda! Şimdilik diğer markalarımıza göz atabilirsiniz.`
                        : `Products from this brand will be in stock very soon! Check out our other brands for now.`}
                    </p>
                    <button
                      onClick={() => setSelectedBrand(null)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25"
                    >
                      <span>{lang === 'tr' ? 'Tüm Ürünlere Dön' : 'Back to All Products'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-8 sm:p-12 text-center shadow-2xl shadow-primary-500/20">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-300 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{t('sub.ctaTitle')}</h2>
              <p className="text-primary-100 max-w-lg mx-auto mb-8 leading-relaxed">{t('sub.ctaDesc')}</p>
              <Link to="/urunler" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-extrabold rounded-2xl shadow-2xl hover:shadow-white/20 transition-all hover:scale-105 active:scale-95">
                <span>{t('sub.ctaBtn')}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
