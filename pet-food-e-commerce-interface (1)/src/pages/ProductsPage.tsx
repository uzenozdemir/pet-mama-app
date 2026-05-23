import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, ChevronDown, SlidersHorizontal, Star, Flame } from 'lucide-react';
import { products, brands } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useI18n } from '../context/I18nContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductsPage() {
  const { t, lang } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('kategori') || '';
  const initialTab = searchParams.get('tab') || '';
  const searchQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedAge, setSelectedAge] = useState('');
  const [selectedWeight, setSelectedWeight] = useState('');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [showOnlyDiscount, setShowOnlyDiscount] = useState(false);
  const [showOnlyStock, setShowOnlyStock] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }
    if (selectedAge) {
      result = result.filter((p) => p.ageGroup === selectedAge || p.ageGroup === 'all');
    }
    if (selectedWeight) {
      if (selectedWeight === 'small') result = result.filter((p) => p.weightGram <= 2000);
      else if (selectedWeight === 'medium') result = result.filter((p) => p.weightGram > 2000 && p.weightGram <= 7000);
      else if (selectedWeight === 'large') result = result.filter((p) => p.weightGram > 7000);
    }
    if (showOnlyDiscount) {
      result = result.filter((p) => p.discountPercent && p.discountPercent > 0);
    }
    if (showOnlyStock) {
      result = result.filter((p) => p.inStock && p.stockCount > 0);
    }

    switch (selectedSort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'discount': result.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0)); break;
      default: result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, selectedBrand, selectedAge, selectedWeight, selectedSort, showOnlyDiscount, showOnlyStock, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setSelectedAge('');
    setSelectedWeight('');
    setShowOnlyDiscount(false);
    setShowOnlyStock(false);
    setSearchParams({});
  };

  const hasFilters = selectedCategory || selectedBrand || selectedAge || selectedWeight || showOnlyDiscount || showOnlyStock;

  const pageTitle = searchQuery
    ? `${t('pp.title.search')}: "${searchQuery}"`
    : selectedCategory === 'cat'
    ? t('pp.title.cat')
    : selectedCategory === 'dog'
    ? t('pp.title.dog')
    : t('pp.title.all');

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-sm">{t('pp.category')}</h4>
        <div className="space-y-2">
          {[
            { value: 'cat', label: t('nav.catFood') },
            { value: 'dog', label: t('nav.dogFood') },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === opt.value}
                onChange={() => setSelectedCategory(opt.value)}
                className="w-4 h-4 text-primary-500 border-slate-300 focus:ring-primary-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary-600 transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-sm">{t('pp.brand')}</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <label key={brand.name} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="brand"
                checked={selectedBrand === brand.name}
                onChange={() => setSelectedBrand(brand.name)}
                className="w-4 h-4 text-primary-500 border-slate-300 focus:ring-primary-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary-600 transition-colors">
                {brand.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Age */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-sm">{t('pp.ageGroup')}</h4>
        <div className="space-y-2">
          {[
            { value: 'kitten', label: t('pp.kitten') },
            { value: 'adult', label: t('pp.adult') },
            { value: 'senior', label: t('pp.senior') },
            { value: 'all', label: t('pp.allAges') },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="age"
                checked={selectedAge === opt.value}
                onChange={() => setSelectedAge(opt.value)}
                className="w-4 h-4 text-primary-500 border-slate-300 focus:ring-primary-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary-600 transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Weight */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-sm">{t('pp.weight')}</h4>
        <div className="space-y-2">
          {[
            { value: 'small', label: t('pp.small') },
            { value: 'medium', label: t('pp.medium') },
            { value: 'large', label: t('pp.large') },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="weight"
                checked={selectedWeight === opt.value}
                onChange={() => setSelectedWeight(opt.value)}
                className="w-4 h-4 text-primary-500 border-slate-300 focus:ring-primary-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary-600 transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Filters */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-sm">
          {lang === 'tr' ? 'Hızlı Filtreler' : 'Quick Filters'}
        </h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={showOnlyDiscount}
              onChange={(e) => setShowOnlyDiscount(e.target.checked)}
              className="w-4 h-4 text-red-500 border-slate-300 rounded focus:ring-red-500"
            />
            <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-red-600 transition-colors flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              {lang === 'tr' ? 'İndirimli Ürünler' : 'Discounted Products'}
            </span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={showOnlyStock}
              onChange={(e) => setShowOnlyStock(e.target.checked)}
              className="w-4 h-4 text-green-500 border-slate-300 rounded focus:ring-green-500"
            />
            <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-green-600 transition-colors flex items-center gap-1">
              <Star className="w-3.5 h-3.5" />
              {lang === 'tr' ? 'Stokta Olanlar' : 'In Stock'}
            </span>
          </label>
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="w-full py-2.5 text-sm font-bold text-red-500 hover:text-red-600 border border-red-200 dark:border-red-800 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          {t('pp.clearFilters')}
        </button>
      )}
    </div>
  );

  if (initialTab === 'markalar') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-8">{t('nav.brands')}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/80 flex flex-col items-center gap-3 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl ${brand.color} flex items-center justify-center text-white font-extrabold text-xl shadow-lg`}>
                  {brand.logo}
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {pageTitle}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              {filteredProducts.length} {t('pp.found')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{t('pp.filter')}</span>
            </button>

            <div className="relative">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="appearance-none px-4 py-2.5 pr-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
              >
                <option value="popular">{t('pp.sortPopular')}</option>
                <option value="price-asc">{t('pp.sortPriceAsc')}</option>
                <option value="price-desc">{t('pp.sortPriceDesc')}</option>
                <option value="rating">{t('pp.sortRating')}</option>
                <option value="discount">{lang === 'tr' ? 'En Yüksek İndirim' : 'Highest Discount'}</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Filter className="w-4 h-4 text-primary-500" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{t('pp.filter')}</h3>
              </div>
              <FilterContent />
            </div>
          </aside>

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-slate-500 dark:text-slate-400 text-lg">{t('pp.noProducts')}</p>
                <button onClick={clearFilters} className="mt-4 text-primary-500 font-bold hover:underline">
                  {t('pp.noProductsClear')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white dark:bg-slate-900 z-50 overflow-y-auto lg:hidden shadow-2xl"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-900 dark:text-white">{t('pp.filter')}</h3>
                  <button onClick={() => setMobileFilterOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </button>
                </div>
                <FilterContent />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
