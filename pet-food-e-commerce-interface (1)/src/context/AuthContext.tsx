import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Pet {
  id: string;
  name: string;
  type: 'cat' | 'dog';
  breed: string;
  age: number;
  weight: number;
  image: string;
  foodConsumptionPerDay: number; // gram
  currentFoodStock: number; // gram
  allergies: string[];
}

export interface Address {
  id: string;
  title: string;
  fullName: string;
  address: string;
  city: string;
  district: string;
  phone: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'delivered' | 'shipped' | 'processing' | 'cancelled';
  total: number;
  items: { name: string; quantity: number; price: number; productId: string; image: string }[];
  deliverySlot?: { date: string; timeSlot: string };
}

export interface Subscription {
  id: string;
  productName: string;
  plan: '3-month' | '1-year';
  startDate: string;
  nextDelivery: string;
  deliveryDay: number;
  deliveryTime: string;
  status: 'active' | 'paused' | 'cancelled';
  monthlyPrice: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  orders: Order[];
  subscriptions: Subscription[];
  pets: Pet[];
  loyaltyPoints: number;
  loyaltyLevel: 'bronze' | 'silver' | 'gold' | 'platinum';
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, _password: string, phone: string) => boolean;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  addSubscription: (sub: Omit<Subscription, 'id'>) => void;
  addOrder: (order: Omit<Order, 'id'>) => void;
  addPet: (pet: Omit<Pet, 'id'>) => void;
  removePet: (id: string) => void;
  updatePetFoodStock: (petId: string, newStock: number) => void;
  addLoyaltyPoints: (points: number) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  login: () => false,
  register: () => false,
  logout: () => {},
  addAddress: () => {},
  removeAddress: () => {},
  addSubscription: () => {},
  addOrder: () => {},
  addPet: () => {},
  removePet: () => {},
  updatePetFoodStock: () => {},
  addLoyaltyPoints: () => {},
});

const STORAGE_KEY = 'petmama_user';

const demoUser: User = {
  id: '1',
  name: 'Ahmet Yılmaz',
  email: 'ahmet@example.com',
  phone: '0555 123 4567',
  addresses: [
    {
      id: '1',
      title: 'Ev Adresi',
      fullName: 'Ahmet Yılmaz',
      address: 'Atatürk Cad. No:45 D:12',
      city: 'İstanbul',
      district: 'Kadıköy',
      phone: '0555 123 4567',
    },
  ],
  orders: [
    {
      id: 'ORD-001',
      date: '2025-04-15',
      status: 'delivered',
      total: 899,
      items: [{ name: 'Royal Canin Feline Health Nutrition', quantity: 1, price: 899, productId: '1', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop' }],
      deliverySlot: { date: '2025-04-15', timeSlot: '15:00 - 16:00' },
    },
    {
      id: 'ORD-002',
      date: '2025-05-02',
      status: 'shipped',
      total: 1299,
      items: [{ name: 'Royal Canin Medium Adult', quantity: 1, price: 1299, productId: '5', image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop' }],
      deliverySlot: { date: '2025-05-10', timeSlot: '10:00 - 11:00' },
    },
  ],
  subscriptions: [
    {
      id: 'SUB-001',
      productName: 'Royal Canin Feline Health Nutrition',
      plan: '3-month',
      startDate: '2025-05-01',
      nextDelivery: '2025-06-01',
      deliveryDay: 1,
      deliveryTime: '15:00 - 16:00',
      status: 'active',
      monthlyPrice: 809,
    },
  ],
  pets: [
    {
      id: 'pet-1',
      name: 'Minnoş',
      type: 'cat',
      breed: 'British Shorthair',
      age: 3,
      weight: 4.5,
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop',
      foodConsumptionPerDay: 60,
      currentFoodStock: 240,
      allergies: ['Tahıl'],
    },
    {
      id: 'pet-2',
      name: 'Karabaş',
      type: 'dog',
      breed: 'Golden Retriever',
      age: 5,
      weight: 28,
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop',
      foodConsumptionPerDay: 350,
      currentFoodStock: 2100,
      allergies: [],
    },
  ],
  loyaltyPoints: 2450,
  loyaltyLevel: 'gold',
};

function getLoyaltyLevel(points: number): 'bronze' | 'silver' | 'gold' | 'platinum' {
  if (points >= 5000) return 'platinum';
  if (points >= 2500) return 'gold';
  if (points >= 1000) return 'silver';
  return 'bronze';
}

function getNextLevelPoints(currentLevel: string): number {
  switch (currentLevel) {
    case 'bronze': return 1000;
    case 'silver': return 2500;
    case 'gold': return 5000;
    case 'platinum': return 10000;
    default: return 1000;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    }
    return null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = (email: string, password: string) => {
    if (email === 'ahmet@example.com' && password === '123456') {
      setUser(demoUser);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, _password: string, phone: string) => {
    const newUser: User = {
      id: '2',
      name,
      email,
      phone,
      addresses: [],
      orders: [],
      subscriptions: [],
      pets: [],
      loyaltyPoints: 0,
      loyaltyLevel: 'bronze',
    };
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (user) {
      setUser({ ...user, addresses: [...user.addresses, { ...address, id: Date.now().toString() }] });
    }
  };

  const removeAddress = (id: string) => {
    if (user) {
      setUser({ ...user, addresses: user.addresses.filter((a) => a.id !== id) });
    }
  };

  const addSubscription = (sub: Omit<Subscription, 'id'>) => {
    if (user) {
      setUser({ ...user, subscriptions: [...user.subscriptions, { ...sub, id: 'SUB-' + Date.now() }] });
    }
  };

  const addOrder = (order: Omit<Order, 'id'>) => {
    if (user) {
      setUser({ ...user, orders: [{ ...order, id: 'ORD-' + Date.now() }, ...user.orders] });
    }
  };

  const addPet = (pet: Omit<Pet, 'id'>) => {
    if (user) {
      setUser({ ...user, pets: [...user.pets, { ...pet, id: 'PET-' + Date.now() }] });
    }
  };

  const removePet = (id: string) => {
    if (user) {
      setUser({ ...user, pets: user.pets.filter((p) => p.id !== id) });
    }
  };

  const updatePetFoodStock = (petId: string, newStock: number) => {
    if (user) {
      setUser({
        ...user,
        pets: user.pets.map((p) => (p.id === petId ? { ...p, currentFoodStock: newStock } : p)),
      });
    }
  };

  const addLoyaltyPoints = (points: number) => {
    if (user) {
      const newPoints = user.loyaltyPoints + points;
      setUser({
        ...user,
        loyaltyPoints: newPoints,
        loyaltyLevel: getLoyaltyLevel(newPoints),
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        register,
        logout,
        addAddress,
        removeAddress,
        addSubscription,
        addOrder,
        addPet,
        removePet,
        updatePetFoodStock,
        addLoyaltyPoints,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export { getLoyaltyLevel, getNextLevelPoints };
