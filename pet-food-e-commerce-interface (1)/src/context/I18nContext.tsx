import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'tr' | 'en';

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  tr: {
    // Header
    'nav.home': 'Anasayfa',
    'nav.catFood': 'Kedi Mamaları',
    'nav.dogFood': 'Köpek Mamaları',
    'nav.brands': 'Markalar',
    'nav.products': 'Ürünler',
    'nav.profile': 'Profilim',
    'nav.login': 'Giriş Yap / Kayıt Ol',
    'search.placeholder': 'Ürün, marka veya kategori ara...',

    // Hero
    'hero.badge': 'Premium Abonelik ile %10 İndirim',
    'hero.title': 'Evcil Dostunuz İçin',
    'hero.highlight': 'En İyi Beslenme',
    'hero.desc': 'Kedi ve köpek dostlarınız için özenle seçilmiş, veteriner onaylı premium mama çeşitleri. Abone olun, her ay kapınıza gelsin.',
    'hero.shopNow': 'Alışverişe Başla',
    'hero.catFood': 'Kedi Mamaları',
    'hero.rating': 'Müşteri Memnuniyeti',
    'hero.freeDelivery': 'Randevulu Teslimat',

    // AI
    'ai.button': 'Sana Özel Mama Bul',

    // Features
    'feat.scheduledDelivery': 'Randevulu Teslimat',
    'feat.scheduledDeliveryDesc': 'Size uygun zamanda',
    'feat.vetApproved': 'Veteriner Onaylı',
    'feat.vetApprovedDesc': 'Sağlıklı beslenme',
    'feat.support': '7/24 Destek',
    'feat.supportDesc': 'Uzman ekibimiz',
    'feat.easyReturn': 'Kolay İade',
    'feat.easyReturnDesc': '30 gün içinde',

    // Categories
    'cat.title': 'Kategoriler',
    'cat.desc': 'Kediniz ve köpeğiniz için özenle seçilmiş ürün kategorileri',
    'cat.catFood': 'Kedi Mamaları',
    'cat.catFoodDesc': 'Kediniz için en iyi beslenme',
    'cat.dogFood': 'Köpek Mamaları',
    'cat.dogFoodDesc': 'Köpeğiniz için sağlıklı seçenekler',
    'cat.brands': 'Öne Çıkan Markalar',
    'cat.brandsDesc': 'Güvenilir markalar bir arada',
    'cat.explore': 'Keşfet',

    // Products
    'prod.featured': 'Öne Çıkan Ürünler',
    'prod.featuredDesc': 'En çok tercih edilen mamalar',
    'prod.bestsellers': 'Çok Satanlar',
    'prod.bestsellersDesc': 'Diğer müşterilerimizin favorileri',
    'prod.seeAll': 'Tümünü Gör',
    'prod.reviews': 'değerlendirme',
    'prod.addToCart': 'Sepete Ekle',
    'prod.added': 'Sepete Eklendi',

    // Brands
    'brand.title': 'Güvenilir Markalar',
    'brand.desc': 'Dünyanın önde gelen evcil hayvan gıda markaları',

    // Subscription CTA
    'sub.ctaTitle': 'Premium Abonelik Başlat',
    'sub.ctaDesc': 'Her ay otomatik teslimat ile %10 indirim kazanın. İlk teslimat tarihini siz seçin, gerisini biz halledelim.',
    'sub.ctaBtn': 'Hemen Abone Ol',

    // Products Page
    'pp.title.all': 'Tüm Ürünler',
    'pp.title.cat': 'Kedi Mamaları',
    'pp.title.dog': 'Köpek Mamaları',
    'pp.title.search': 'Arama Sonuçları',
    'pp.found': 'ürün bulundu',
    'pp.filter': 'Filtreler',
    'pp.category': 'Kategori',
    'pp.brand': 'Marka',
    'pp.ageGroup': 'Yaş Grubu',
    'pp.weight': 'Gramaj',
    'pp.sort': 'Sıralama',
    'pp.sortPopular': 'Popülerlik',
    'pp.sortPriceAsc': 'Fiyat: Düşükten Yükseğe',
    'pp.sortPriceDesc': 'Fiyat: Yüksekten Düşüğe',
    'pp.sortRating': 'En Yüksek Puan',
    'pp.clearFilters': 'Filtreleri Temizle',
    'pp.noProducts': 'Bu filtrelere uygun ürün bulunamadı.',
    'pp.noProductsClear': 'Filtreleri temizle',
    'pp.kitten': 'Yavru',
    'pp.adult': 'Yetişkin',
    'pp.senior': 'Yaşlı',
    'pp.allAges': 'Tüm Yaşlar',
    'pp.small': '0 - 2 kg',
    'pp.medium': '2 - 7 kg',
    'pp.large': '7 kg üzeri',

    // Product Detail
    'pd.breadcrumbHome': 'Anasayfa',
    'pd.breadcrumbProducts': 'Ürünler',
    'pd.purchaseOption': 'Satın Alma Seçeneği',
    'pd.once': 'Tek Seferlik Al',
    'pd.onceDesc': 'Bir kereliğine sipariş ver',
    'pd.subscribe': 'Premium Abone Ol',
    'pd.subscribeDesc': 'Aylık düzenli teslimat',
    'pd.perMonth': '/ay',
    'pd.subDuration': 'Abonelik Süresi Seçin:',
    'pd.3month': '3 Aylık',
    'pd.3monthDiscount': '%10 İndirim',
    'pd.1year': '1 Yıllık',
    'pd.1yearDiscount': '%15 İndirim',
    'pd.autoRenew': 'Aboneliğiniz ilk teslimat tarihinden itibaren her ayın aynı günü ve saatinde otomatik olarak yenilenecektir. İstediğiniz zaman duraklatabilir veya iptal edebilirsiniz.',
    'pd.quantity': 'Adet',
    'pd.trustDelivery': 'Randevulu Teslimat',
    'pd.trustOriginal': 'Orijinal Ürün',
    'pd.trustReturn': '30 Gün İade',
    'pd.related': 'Benzer Ürünler',
    'pd.monthlySameDay': 'Her ay aynı gün',

    // Cart
    'cart.title': 'Alışveriş Sepeti',
    'cart.empty': 'Sepetiniz Boş',
    'cart.emptyDesc': 'Sepetinize ürün ekleyerek alışverişe başlayabilirsiniz.',
    'cart.shopNow': 'Alışverişe Başla',
    'cart.deliveryTime': 'Teslimat Zamanı Seçin',
    'cart.orderSummary': 'Sipariş Özeti',
    'cart.subtotal': 'Ara Toplam',
    'cart.shipping': 'Kargo',
    'cart.free': 'Ücretsiz',
    'cart.subDiscount': 'Abonelik İndirimi',
    'cart.applied': 'Uygulandı',
    'cart.total': 'Toplam',
    'cart.subNote': 'Abonelik ürünleri aylık olarak yenilenecektir',
    'cart.deliveryAt': 'Teslimat Zamanı:',
    'cart.checkout': 'Ödemeye Geç',
    'cart.continue': 'Alışverişe Devam Et',

    // Delivery Calendar
    'dc.deliveryDate': 'Teslimat Tarihi',
    'dc.deliveryTime': 'Teslimat Saati',
    'dc.selected': 'Seçilen Teslimat',

    // Checkout
    'co.title': 'Ödeme',
    'co.stepAddress': 'Adres',
    'co.stepPayment': 'Ödeme',
    'co.stepConfirm': 'Onay',
    'co.deliveryAddress': 'Teslimat Adresi',
    'co.noAddress': 'Kayıtlı adres bulunmuyor.',
    'co.addAddressNote': 'Profil sayfanızdan adres ekleyebilirsiniz.',
    'co.continue': 'Devam Et',
    'co.paymentMethod': 'Ödeme Yöntemi',
    'co.card': 'Kredi / Banka Kartı',
    'co.cod': 'Kapıda Ödeme',
    'co.cardName': 'Kart Üzerindeki İsim',
    'co.cardNumber': 'Kart Numarası',
    'co.expiry': 'Son Kullanma',
    'co.cvc': 'CVC',
    'co.back': 'Geri',
    'co.orderConfirm': 'Sipariş Onayı',
    'co.orderSummary': 'Sipariş Özeti',
    'co.deliveryInfo': 'Teslimat Bilgisi',
    'co.subInfo': 'Abonelik Bilgisi',
    'co.autoRenewInfo': 'Aboneliğiniz her ayın {day}. günü, saat {time} arasında otomatik olarak yenilenir.',
    'co.complete': 'Siparişi Tamamla',
    'co.processing': 'İşleniyor...',
    'co.needLogin': 'Giriş Yapmanız Gerekiyor',
    'co.needLoginDesc': 'Siparişi tamamlamak için lütfen giriş yapın veya kayıt olun.',
    'co.login': 'Giriş Yap',
    'co.register': 'Kayıt Ol',
    'co.successTitle': 'Siparişiniz Alındı!',
    'co.successDesc': 'Siparişiniz başarıyla oluşturuldu.',
    'co.subActive': 'Aboneliğiniz aktif edildi. Her ay aynı gün ve saatte otomatik teslimat yapılacaktır.',
    'co.viewOrders': 'Siparişlerimi Gör',

    // Login
    'login.welcome': 'Hoş Geldiniz',
    'login.desc': 'Hesabınıza giriş yapın',
    'login.email': 'E-posta',
    'login.password': 'Şifre',
    'login.loginBtn': 'Giriş Yap',
    'login.noAccount': 'Hesabınız yok mu?',
    'login.register': 'Kayıt Ol',
    'login.demo': 'Demo giriş: ahmet@example.com / 123456',

    // Register
    'reg.title': 'Hesap Oluştur',
    'reg.desc': "PetMama'ya katılın",
    'reg.name': 'Ad Soyad',
    'reg.phone': 'Telefon',
    'reg.terms': 'Kullanım Koşulları',
    'reg.privacy': 'Gizlilik Politikası',
    'reg.agree': 'nı kabul ediyorum.',
    'reg.registerBtn': 'Kayıt Ol',
    'reg.hasAccount': 'Zaten hesabınız var mı?',
    'reg.login': 'Giriş Yap',

    // Profile
    'prof.logout': 'Çıkış Yap',
    'prof.orders': 'Siparişlerim',
    'prof.subscriptions': 'Aboneliklerim',
    'prof.addresses': 'Adreslerim',
    'prof.pets': 'Dostlarım',
    'prof.noOrders': 'Henüz siparişiniz bulunmuyor.',
    'prof.noSubs': 'Aktif aboneliğiniz bulunmuyor.',
    'prof.noAddresses': 'Kayıtlı adres bulunmuyor.',
    'prof.noPets': 'Henüz evcil hayvan eklenmemiş.',
    'prof.addAddress': 'Yeni Adres Ekle',
    'prof.addPet': 'Yeni Dost Ekle',
    'prof.plan': 'Plan',
    'prof.monthlyFee': 'Aylık Ücret',
    'prof.startDate': 'Başlangıç',
    'prof.nextDelivery': 'Sonraki Teslimat',
    'prof.autoRenew': 'Otomatik Yenileme',
    'prof.autoRenewDesc': 'Her ayın {day}. günü, saat {time} arasında otomatik olarak yenilenir.',
    'prof.cancel': 'İptal',
    'prof.save': 'Kaydet',
    'prof.addressTitle': 'Adres Başlığı (Ev, İş)',
    'prof.fullName': 'Ad Soyad',
    'prof.address': 'Adres',
    'prof.district': 'İlçe',
    'prof.city': 'Şehir',
    'prof.foodRemaining': 'Tahmini mama bitiş süresi',
    'prof.days': 'Gün',
    'prof.loyaltyTitle': 'Pati Puanı',
    'prof.loyaltyDesc': 'Bir sonraki seviyeye',
    'prof.loyaltyPoints': 'Puan',
    'prof.bronze': 'Bronz',
    'prof.silver': 'Gümüş',
    'prof.gold': 'Altın',
    'prof.platinum': 'Platin',
    'prof.repeatOrder': 'Aynı Ayarlarla Tekrarla',
    'prof.delivery': 'Teslimat',

    // Order Status
    'status.delivered': 'Teslim Edildi',
    'status.shipped': 'Kargoda',
    'status.processing': 'İşleniyor',
    'status.cancelled': 'İptal Edildi',
    'status.active': 'Aktif',
    'status.paused': 'Duraklatıldı',

    // Toast
    'toast.addedToCart': 'Sepete eklendi',
    'toast.removedFromCart': 'Sepetten çıkarıldı',
    'toast.loginSuccess': 'Giriş başarılı',
    'toast.logoutSuccess': 'Çıkış yapıldı',
    'toast.addressAdded': 'Adres eklendi',
    'toast.addressRemoved': 'Adres silindi',
    'toast.orderRepeated': 'Sipariş tekrarlandı',

    // Footer
    'footer.rights': 'Tüm hakları saklıdır.',
  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.catFood': 'Cat Food',
    'nav.dogFood': 'Dog Food',
    'nav.brands': 'Brands',
    'nav.products': 'Products',
    'nav.profile': 'My Profile',
    'nav.login': 'Login / Register',
    'search.placeholder': 'Search product, brand or category...',

    // Hero
    'hero.badge': '%10 Off with Premium Subscription',
    'hero.title': 'The Best Nutrition',
    'hero.highlight': 'For Your Pet',
    'hero.desc': 'Carefully selected, vet-approved premium food varieties for your cat and dog friends. Subscribe and get it delivered every month.',
    'hero.shopNow': 'Start Shopping',
    'hero.catFood': 'Cat Food',
    'hero.rating': 'Customer Satisfaction',
    'hero.freeDelivery': 'Scheduled Delivery',

    // AI
    'ai.button': 'Find Your Perfect Food',

    // Features
    'feat.scheduledDelivery': 'Scheduled Delivery',
    'feat.scheduledDeliveryDesc': 'At your convenience',
    'feat.vetApproved': 'Vet Approved',
    'feat.vetApprovedDesc': 'Healthy nutrition',
    'feat.support': '24/7 Support',
    'feat.supportDesc': 'Expert team',
    'feat.easyReturn': 'Easy Returns',
    'feat.easyReturnDesc': 'Within 30 days',

    // Categories
    'cat.title': 'Categories',
    'cat.desc': 'Carefully selected product categories for your cat and dog',
    'cat.catFood': 'Cat Food',
    'cat.catFoodDesc': 'Best nutrition for your cat',
    'cat.dogFood': 'Dog Food',
    'cat.dogFoodDesc': 'Healthy options for your dog',
    'cat.brands': 'Featured Brands',
    'cat.brandsDesc': 'Trusted brands in one place',
    'cat.explore': 'Explore',

    // Products
    'prod.featured': 'Featured Products',
    'prod.featuredDesc': 'Most preferred foods',
    'prod.bestsellers': 'Best Sellers',
    'prod.bestsellersDesc': 'Favorites of other customers',
    'prod.seeAll': 'See All',
    'prod.reviews': 'reviews',
    'prod.addToCart': 'Add to Cart',
    'prod.added': 'Added to Cart',

    // Brands
    'brand.title': 'Trusted Brands',
    'brand.desc': "World's leading pet food brands",

    // Subscription CTA
    'sub.ctaTitle': 'Start Premium Subscription',
    'sub.ctaDesc': 'Save %10 with automatic monthly delivery. You choose the first delivery date, we handle the rest.',
    'sub.ctaBtn': 'Subscribe Now',

    // Products Page
    'pp.title.all': 'All Products',
    'pp.title.cat': 'Cat Food',
    'pp.title.dog': 'Dog Food',
    'pp.title.search': 'Search Results',
    'pp.found': 'products found',
    'pp.filter': 'Filters',
    'pp.category': 'Category',
    'pp.brand': 'Brand',
    'pp.ageGroup': 'Age Group',
    'pp.weight': 'Weight',
    'pp.sort': 'Sort By',
    'pp.sortPopular': 'Popularity',
    'pp.sortPriceAsc': 'Price: Low to High',
    'pp.sortPriceDesc': 'Price: High to Low',
    'pp.sortRating': 'Highest Rated',
    'pp.clearFilters': 'Clear Filters',
    'pp.noProducts': 'No products found matching these filters.',
    'pp.noProductsClear': 'Clear filters',
    'pp.kitten': 'Kitten',
    'pp.adult': 'Adult',
    'pp.senior': 'Senior',
    'pp.allAges': 'All Ages',
    'pp.small': '0 - 2 kg',
    'pp.medium': '2 - 7 kg',
    'pp.large': 'Over 7 kg',

    // Product Detail
    'pd.breadcrumbHome': 'Home',
    'pd.breadcrumbProducts': 'Products',
    'pd.purchaseOption': 'Purchase Option',
    'pd.once': 'Buy Once',
    'pd.onceDesc': 'Order one time only',
    'pd.subscribe': 'Premium Subscribe',
    'pd.subscribeDesc': 'Monthly recurring delivery',
    'pd.perMonth': '/month',
    'pd.subDuration': 'Select Subscription Duration:',
    'pd.3month': '3 Months',
    'pd.3monthDiscount': '%10 Off',
    'pd.1year': '1 Year',
    'pd.1yearDiscount': '%15 Off',
    'pd.autoRenew': 'Your subscription will automatically renew on the same day and time each month starting from the first delivery date. You can pause or cancel anytime.',
    'pd.quantity': 'Quantity',
    'pd.trustDelivery': 'Scheduled Delivery',
    'pd.trustOriginal': 'Original Product',
    'pd.trustReturn': '30 Day Return',
    'pd.related': 'Similar Products',
    'pd.monthlySameDay': 'Same day every month',

    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your Cart is Empty',
    'cart.emptyDesc': 'Add products to your cart to start shopping.',
    'cart.shopNow': 'Start Shopping',
    'cart.deliveryTime': 'Select Delivery Time',
    'cart.orderSummary': 'Order Summary',
    'cart.subtotal': 'Subtotal',
    'cart.shipping': 'Shipping',
    'cart.free': 'Free',
    'cart.subDiscount': 'Subscription Discount',
    'cart.applied': 'Applied',
    'cart.total': 'Total',
    'cart.subNote': 'Subscription items will renew monthly',
    'cart.deliveryAt': 'Delivery Time:',
    'cart.checkout': 'Proceed to Payment',
    'cart.continue': 'Continue Shopping',

    // Delivery Calendar
    'dc.deliveryDate': 'Delivery Date',
    'dc.deliveryTime': 'Delivery Time',
    'dc.selected': 'Selected Delivery',

    // Checkout
    'co.title': 'Checkout',
    'co.stepAddress': 'Address',
    'co.stepPayment': 'Payment',
    'co.stepConfirm': 'Confirm',
    'co.deliveryAddress': 'Delivery Address',
    'co.noAddress': 'No saved addresses found.',
    'co.addAddressNote': 'You can add addresses from your profile page.',
    'co.continue': 'Continue',
    'co.paymentMethod': 'Payment Method',
    'co.card': 'Credit / Debit Card',
    'co.cod': 'Cash on Delivery',
    'co.cardName': 'Name on Card',
    'co.cardNumber': 'Card Number',
    'co.expiry': 'Expiry',
    'co.cvc': 'CVC',
    'co.back': 'Back',
    'co.orderConfirm': 'Order Confirmation',
    'co.orderSummary': 'Order Summary',
    'co.deliveryInfo': 'Delivery Information',
    'co.subInfo': 'Subscription Information',
    'co.autoRenewInfo': 'Your subscription will automatically renew on the {day}th of each month between {time}.',
    'co.complete': 'Complete Order',
    'co.processing': 'Processing...',
    'co.needLogin': 'Login Required',
    'co.needLoginDesc': 'Please login or register to complete your order.',
    'co.login': 'Login',
    'co.register': 'Register',
    'co.successTitle': 'Order Received!',
    'co.successDesc': 'Your order has been successfully placed.',
    'co.subActive': 'Your subscription is now active. Automatic delivery will occur on the same day and time every month.',
    'co.viewOrders': 'View My Orders',

    // Login
    'login.welcome': 'Welcome',
    'login.desc': 'Sign in to your account',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.loginBtn': 'Login',
    'login.noAccount': "Don't have an account?",
    'login.register': 'Register',
    'login.demo': 'Demo login: ahmet@example.com / 123456',

    // Register
    'reg.title': 'Create Account',
    'reg.desc': 'Join PetMama',
    'reg.name': 'Full Name',
    'reg.phone': 'Phone',
    'reg.terms': 'Terms of Service',
    'reg.privacy': 'Privacy Policy',
    'reg.agree': '.',
    'reg.registerBtn': 'Register',
    'reg.hasAccount': 'Already have an account?',
    'reg.login': 'Login',

    // Profile
    'prof.logout': 'Logout',
    'prof.orders': 'My Orders',
    'prof.subscriptions': 'My Subscriptions',
    'prof.addresses': 'My Addresses',
    'prof.pets': 'My Pets',
    'prof.noOrders': 'You have no orders yet.',
    'prof.noSubs': 'You have no active subscriptions.',
    'prof.noAddresses': 'No saved addresses.',
    'prof.noPets': 'No pets added yet.',
    'prof.addAddress': 'Add New Address',
    'prof.addPet': 'Add New Pet',
    'prof.plan': 'Plan',
    'prof.monthlyFee': 'Monthly Fee',
    'prof.startDate': 'Start Date',
    'prof.nextDelivery': 'Next Delivery',
    'prof.autoRenew': 'Auto Renewal',
    'prof.autoRenewDesc': 'Automatically renews on the {day}th of each month between {time}.',
    'prof.cancel': 'Cancel',
    'prof.save': 'Save',
    'prof.addressTitle': 'Address Title (Home, Work)',
    'prof.fullName': 'Full Name',
    'prof.address': 'Address',
    'prof.district': 'District',
    'prof.city': 'City',
    'prof.foodRemaining': 'Estimated food runs out in',
    'prof.days': 'Days',
    'prof.loyaltyTitle': 'Paw Points',
    'prof.loyaltyDesc': 'to next level',
    'prof.loyaltyPoints': 'Points',
    'prof.bronze': 'Bronze',
    'prof.silver': 'Silver',
    'prof.gold': 'Gold',
    'prof.platinum': 'Platinum',
    'prof.repeatOrder': 'Repeat with Same Settings',
    'prof.delivery': 'Delivery',

    // Order Status
    'status.delivered': 'Delivered',
    'status.shipped': 'Shipped',
    'status.processing': 'Processing',
    'status.cancelled': 'Cancelled',
    'status.active': 'Active',
    'status.paused': 'Paused',

    // Toast
    'toast.addedToCart': 'Added to cart',
    'toast.removedFromCart': 'Removed from cart',
    'toast.loginSuccess': 'Login successful',
    'toast.logoutSuccess': 'Logged out',
    'toast.addressAdded': 'Address added',
    'toast.addressRemoved': 'Address removed',
    'toast.orderRepeated': 'Order repeated',

    // Footer
    'footer.rights': 'All rights reserved.',
  },
};

const I18nContext = createContext<I18nContextType>({
  lang: 'tr',
  setLang: () => {},
  t: (key: string) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('lang') as Language) || 'tr';
    }
    return 'tr';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Language) => setLangState(newLang);

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
