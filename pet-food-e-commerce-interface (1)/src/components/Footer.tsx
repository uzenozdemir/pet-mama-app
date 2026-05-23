import { PawPrint, Heart } from 'lucide-react';
import { useI18n } from '../context/I18nContext';

export default function Footer() {
  const { t, lang } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <PawPrint className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              PetMama
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <span>© {year} PetMama.</span>
            <span>{t('footer.rights')}</span>
            <span className="flex items-center gap-1">
              {lang === 'tr' ? 'ile yapıldı' : 'Made with'} <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
