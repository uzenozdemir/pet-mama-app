import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Flame, Clock, RotateCcw } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useI18n } from '../context/I18nContext';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useI18n();
  const [liked, setLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight,
      isSubscription: false,
    });
    showToast(t('toast.addedToCart'), 'success');
    setTimeout(() => setIsAdding(false), 600);
  };

  const isLowStock = product.stockCount <= 10;
  const hasDiscount = product.discountPercent && product.discountPercent > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group relative bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5 transition-shadow duration-300"
    >
      <Link to={`/urun/${product.id}`} className="block">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-700">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          {/* Badges Stack */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {/* Discount Badge */}
            {hasDiscount && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-500 text-white text-[11px] font-extrabold rounded-lg shadow-lg shadow-red-500/20">
                <Flame className="w-3 h-3" />
                %{product.discountPercent} {lang === 'tr' ? 'İndirim' : 'Off'}
              </span>
            )}

            {/* Best Seller Badge */}
            {product.isBestSeller && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500 text-white text-[11px] font-extrabold rounded-lg shadow-lg shadow-amber-500/20">
                <Star className="w-3 h-3 fill-white" />
                {lang === 'tr' ? 'Çok Satan' : 'Best Seller'}
              </span>
            )}

            {/* Stock Badge */}
            {isLowStock && product.inStock && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-orange-500 text-white text-[11px] font-extrabold rounded-lg shadow-lg shadow-orange-500/20">
                <Clock className="w-3 h-3" />
                {lang === 'tr' ? `Son ${product.stockCount} Ürün` : `Last ${product.stockCount}`}
              </span>
            )}

            {/* Out of Stock */}
            {!product.inStock && (
              <span className="inline-flex items-center px-2.5 py-1 bg-slate-600 text-white text-[11px] font-extrabold rounded-lg">
                {lang === 'tr' ? 'Stokta Yok' : 'Out of Stock'}
              </span>
            )}
          </div>

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-slate-400'}`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : i < product.rating
                      ? 'fill-amber-400/50 text-amber-400'
                      : 'text-slate-300 dark:text-slate-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {product.rating}
            </span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              ({product.reviewCount} {t('prod.reviews')})
            </span>
          </div>

          {/* Brand */}
          <p className="text-[11px] font-extrabold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-1">
            {product.brand}
          </p>

          {/* Name */}
          <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 mb-2 min-h-[2.5rem] leading-snug">
            {product.name}
          </h3>

          {/* Weight */}
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
            {product.weight}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            {hasDiscount && product.originalPrice && (
              <span className="text-sm text-slate-400 line-through font-medium">
                {product.originalPrice.toLocaleString('tr-TR')} ₺
              </span>
            )}
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">
              {product.price.toLocaleString('tr-TR')} ₺
            </span>
          </div>

          {/* Subscription Hint */}
          <div className="flex items-center gap-1.5 mb-3 px-2 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
            <RotateCcw className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              {lang === 'tr' ? 'Premium ile her ay %10 daha ucuz' : '%10 cheaper monthly with Premium'}
            </span>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.92 }}
            animate={isAdding ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 0.3 }}
            disabled={!product.inStock}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
              product.inStock
                ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{product.inStock ? t('prod.addToCart') : (lang === 'tr' ? 'Stokta Yok' : 'Out of Stock')}</span>
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
}
