import { Link } from 'react-router-dom';
import { Cat, Dog, Award, ArrowRight } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  color: string;
  image: string;
  index?: number;
}

const iconMap: Record<string, React.ElementType> = {
  cat: Cat,
  dog: Dog,
  brands: Award,
};

export default function CategoryCard({ id, name, description, color, image, index = 0 }: CategoryCardProps) {
  const { t } = useI18n();
  const Icon = iconMap[id] || Award;
  const linkPath = id === 'brands' ? '/urunler?tab=markalar' : `/urunler?kategori=${id}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link
        to={linkPath}
        className="group relative block overflow-hidden rounded-2xl h-64 sm:h-72"
      >
        <img
          src={image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${color} opacity-80 group-hover:opacity-90 transition-opacity duration-300`} />
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-extrabold text-white mb-1">{name}</h3>
          <p className="text-sm text-white/80 mb-3">{description}</p>
          <div className="flex items-center gap-1 text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <span>{t('cat.explore')}</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
