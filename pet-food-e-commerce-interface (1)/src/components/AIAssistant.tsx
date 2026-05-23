import { useState } from 'react';
import { X, Sparkles, Cat, Dog, ChevronRight, ChevronLeft, Search, Check } from 'lucide-react';
import { products } from '../data/products';
import { useI18n } from '../context/I18nContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5;

export default function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const { t, lang } = useI18n();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [step, setStep] = useState<Step>(1);
  const [petType, setPetType] = useState<'cat' | 'dog' | null>(null);
  const [petAge, setPetAge] = useState<'kitten' | 'adult' | 'senior' | null>(null);
  const [petWeight, setPetWeight] = useState<'small' | 'medium' | 'large' | null>(null);
  const [allergies, setAllergies] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<typeof products>([]);

  const allergyOptions = lang === 'tr'
    ? ['Tahıl', 'Süt Ürünleri', 'Tavuk', 'Somon', 'Mısır', 'Soja']
    : ['Grain', 'Dairy', 'Chicken', 'Salmon', 'Corn', 'Soy'];

  const handleFind = () => {
    let result = products.filter((p) => {
      if (petType && p.category !== petType) return false;
      if (petAge && p.ageGroup !== 'all' && p.ageGroup !== petAge) return false;
      return true;
    });

    if (allergies.length > 0) {
      result = result.filter((p) => {
        const desc = p.description.toLowerCase();
        return !allergies.some((a) => desc.includes(a.toLowerCase()));
      });
    }

    setRecommendations(result.slice(0, 4));
    setStep(5);
  };

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight,
      isSubscription: false,
    });
    showToast(t('toast.addedToCart'), 'success');
  };

  const handleClose = () => {
    setStep(1);
    setPetType(null);
    setPetAge(null);
    setPetWeight(null);
    setAllergies([]);
    setRecommendations([]);
    onClose();
  };

  const toggleAllergy = (allergy: string) => {
    setAllergies((prev) =>
      prev.includes(allergy) ? prev.filter((a) => a !== allergy) : [...prev, allergy]
    );
  };

  const stepTitles = lang === 'tr'
    ? ['Evcil Dostunuzun Türü', 'Yaş Grubu', 'Kilo Aralığı', 'Alerjiler', 'Öneriler']
    : ['Pet Type', 'Age Group', 'Weight Range', 'Allergies', 'Recommendations'];

  const stepDescs = lang === 'tr'
    ? ['Kedi mi köpek mi?', 'Kaç yaşında?', 'Kilo aralığı?', 'Bilinen alerjiler?', 'Size özel mamalar']
    : ['Cat or dog?', 'How old?', 'Weight range?', 'Known allergies?', 'Personalized food'];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {lang === 'tr' ? 'Sana Özel Mama Bul' : 'Find Your Perfect Food'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'tr' ? 'Yapay zeka destekli öneri' : 'AI-powered recommendation'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              </button>
            </div>

            {/* Progress */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                <span>{stepTitles[step - 1]}</span>
                <span>{step}/5</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / 5) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{stepDescs[step - 1]}</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              {/* Step 1: Pet Type */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  <button
                    onClick={() => { setPetType('cat'); setStep(2); }}
                    className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-200 ${
                      petType === 'cat'
                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-700'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg">
                      <Cat className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 dark:text-white text-lg">{lang === 'tr' ? 'Kedi' : 'Cat'}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{lang === 'tr' ? 'Kedim için mama arıyorum' : 'Looking for cat food'}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 ml-auto" />
                  </button>

                  <button
                    onClick={() => { setPetType('dog'); setStep(2); }}
                    className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-200 ${
                      petType === 'dog'
                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-700'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg">
                      <Dog className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 dark:text-white text-lg">{lang === 'tr' ? 'Köpek' : 'Dog'}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{lang === 'tr' ? 'Köpeğim için mama arıyorum' : 'Looking for dog food'}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 ml-auto" />
                  </button>
                </motion.div>
              )}

              {/* Step 2: Age */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  {[
                    { value: 'kitten' as const, label: lang === 'tr' ? 'Yavru (0-1 yaş)' : 'Kitten (0-1 year)', desc: lang === 'tr' ? 'Hızlı büyüme dönemi' : 'Rapid growth period' },
                    { value: 'adult' as const, label: lang === 'tr' ? 'Yetişkin (1-7 yaş)' : 'Adult (1-7 years)', desc: lang === 'tr' ? 'Dengeli beslenme' : 'Balanced nutrition' },
                    { value: 'senior' as const, label: lang === 'tr' ? 'Yaşlı (7+ yaş)' : 'Senior (7+ years)', desc: lang === 'tr' ? 'Eklem ve böbrek desteği' : 'Joint & kidney support' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setPetAge(opt.value); setStep(3); }}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                        petAge === opt.value
                          ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-700'
                      }`}
                    >
                      <p className="font-bold text-slate-900 dark:text-white">{opt.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* Step 3: Weight */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  {[
                    { value: 'small' as const, label: lang === 'tr' ? 'Küçük (0-5 kg)' : 'Small (0-5 kg)', desc: lang === 'tr' ? 'Küçük ırk / tekir' : 'Small breed / domestic' },
                    { value: 'medium' as const, label: lang === 'tr' ? 'Orta (5-15 kg)' : 'Medium (5-15 kg)', desc: lang === 'tr' ? 'Orta ırk' : 'Medium breed' },
                    { value: 'large' as const, label: lang === 'tr' ? 'Büyük (15+ kg)' : 'Large (15+ kg)', desc: lang === 'tr' ? 'Büyük ırk' : 'Large breed' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setPetWeight(opt.value); setStep(4); }}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                        petWeight === opt.value
                          ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-700'
                      }`}
                    >
                      <p className="font-bold text-slate-900 dark:text-white">{opt.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* Step 4: Allergies */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {lang === 'tr' ? 'Bilinen alerjileri seçin (opsiyonel):' : 'Select known allergies (optional):'}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {allergyOptions.map((allergy) => (
                      <button
                        key={allergy}
                        onClick={() => toggleAllergy(allergy)}
                        className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200 text-sm font-bold ${
                          allergies.includes(allergy)
                            ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-violet-300'
                        }`}
                      >
                        {allergies.includes(allergy) && <Check className="w-4 h-4" />}
                        <span>{allergy}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep(5)}
                    className="w-full py-3 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
                  >
                    {lang === 'tr' ? 'Alerji yok, devam et' : 'No allergies, continue'}
                  </button>
                </motion.div>
              )}

              {/* Step 5: Recommendations */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-xl p-4 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span className="font-bold text-sm">
                        {lang === 'tr' ? 'Size Özel Öneriler' : 'Personalized For You'}
                      </span>
                    </div>
                    <p className="text-xs text-white/80">
                      {lang === 'tr'
                        ? `${petType === 'cat' ? 'Kedi' : 'Köpek'} / ${petAge === 'kitten' ? 'Yavru' : petAge === 'adult' ? 'Yetişkin' : 'Yaşlı'} / ${allergies.length > 0 ? allergies.join(', ') : 'Alerji yok'}`
                        : `${petType === 'cat' ? 'Cat' : 'Dog'} / ${petAge === 'kitten' ? 'Kitten' : petAge === 'adult' ? 'Adult' : 'Senior'} / ${allergies.length > 0 ? allergies.join(', ') : 'No allergies'}`}
                    </p>
                  </div>

                  {recommendations.length === 0 ? (
                    <div className="text-center py-8">
                      <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                      <p className="text-slate-500 dark:text-slate-400 text-sm">
                        {lang === 'tr' ? 'Bu kriterlere uygun ürün bulunamadı.' : 'No products match these criteria.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recommendations.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl"
                        >
                          <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-slate-900 dark:text-white text-sm truncate">{product.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{product.brand} · {product.weight}</p>
                            <p className="text-sm font-extrabold text-primary-600 dark:text-primary-400">{product.price.toLocaleString('tr-TR')} ₺</p>
                          </div>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold rounded-lg transition-colors shrink-0"
                          >
                            {t('prod.addToCart')}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
            {step > 1 && step < 5 ? (
              <button
                onClick={() => setStep((prev) => (prev - 1) as Step)}
                className="flex items-center gap-1 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                {lang === 'tr' ? 'Geri' : 'Back'}
              </button>
            ) : (
              <div />
            )}

            {step === 4 && (
              <button
                onClick={handleFind}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-violet-500/25"
              >
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'tr' ? 'Önerileri Bul' : 'Find Recommendations'}</span>
              </button>
            )}

            {step === 5 && (
              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/25"
              >
                {lang === 'tr' ? 'Tamam' : 'Done'}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
