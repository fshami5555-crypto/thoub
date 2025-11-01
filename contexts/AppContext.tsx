import React, { createContext, useState, useEffect } from 'react';
import type { User, Product, Banner, LoginBackground, Order, OrderStatus, Database, InvoiceData } from '../types';
import { initialDatabase } from '../constants';

interface AppContextType {
  user: User | null;
  allUsers: User[];
  login: (user: User) => void;
  logout: () => void;
  isAdmin: boolean;
  favorites: number[];
  toggleFavorite: (productId: number) => void;
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: number) => void;
  hasCoupon: boolean;
  setHasCoupon: (has: boolean) => void;
  banners: Banner[];
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  updateBanner: (banner: Banner) => void;
  deleteBanner: (bannerId: number) => void;
  loginBackgrounds: LoginBackground[];
  addLoginBackground: (imageUrl: string) => void;
  deleteLoginBackground: (id: number) => void;
  invoices: InvoiceData[];
  addInvoice: (invoice: InvoiceData) => void;
  categories: string[];
  addCategory: (category: string) => void;
  deleteCategory: (category: string) => void;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

let idCounter = 0;
const generateUniqueId = () => {
    return Date.now() + idCounter++;
};

const loadDatabase = (): Database => {
  try {
    const storedDb = localStorage.getItem('appDatabase');
    if (storedDb) {
      const parsedDb = JSON.parse(storedDb);
      if (parsedDb.products && parsedDb.users) {
        return parsedDb;
      }
    }
  } catch (error) {
    console.error("Failed to parse database from localStorage", error);
  }
  return initialDatabase;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [db, setDb] = useState<Database>(loadDatabase);
  const [user, setUser] = useState<User | null>(null);
  const [hasCoupon, setHasCoupon] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    }
  }, []);

  useEffect(() => {
    const saveInterval = setInterval(() => {
        setDb(currentDb => {
          try {
            localStorage.setItem('appDatabase', JSON.stringify(currentDb));
            console.log("Database autosaved at", new Date().toLocaleTimeString());
          } catch (error) {
            console.error("Failed to autosave database:", error);
          }
          return currentDb;
        });
    }, 60000); // Every 1 minute

    return () => clearInterval(saveInterval);
  }, []);

  const login = (userData: User) => {
    const userToLogin = { ...userData, isAdmin: userData.phone.endsWith('000000000') };
    setUser(userToLogin);
    localStorage.setItem('user', JSON.stringify(userToLogin));

    setDb(prevDb => {
      const userExists = prevDb.users.some(u => u.phone === userData.phone);
      return {
        ...prevDb,
        users: userExists ? prevDb.users : [...prevDb.users, userToLogin],
      };
    });

    const couponKey = `hasCoupon_${userData.phone}`;
    const expirationKey = `couponExpiration_${userData.phone}`;
    if (!localStorage.getItem(couponKey)) {
        setHasCoupon(true);
        localStorage.setItem(couponKey, 'true');
        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + 3);
        localStorage.setItem(expirationKey, expirationDate.toISOString());
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const toggleFavorite = (productId: number) => {
    if (!user) return;
    setDb(prevDb => {
      const userFavorites = prevDb.favorites[user.phone] || [];
      const newFavorites = userFavorites.includes(productId)
        ? userFavorites.filter(id => id !== productId)
        : [...userFavorites, productId];
      return {
        ...prevDb,
        favorites: {
          ...prevDb.favorites,
          [user.phone]: newFavorites,
        },
      };
    });
  };
  
  const addProduct = (productData: Omit<Product, 'id'>) => {
    setDb(prevDb => ({
      ...prevDb,
      products: [...prevDb.products, { ...productData, id: generateUniqueId() }],
    }));
  };
  
  const updateProduct = (updatedProduct: Product) => {
    setDb(prevDb => ({
      ...prevDb,
      products: prevDb.products.map(p => p.id === updatedProduct.id ? updatedProduct : p),
    }));
  };

  const deleteProduct = (productId: number) => {
    setDb(prevDb => ({
      ...prevDb,
      products: prevDb.products.filter(p => p.id !== productId),
    }));
  };

  const addBanner = (bannerData: Omit<Banner, 'id'>) => {
    setDb(prevDb => ({
      ...prevDb,
      banners: [...prevDb.banners, { ...bannerData, id: generateUniqueId() }],
    }));
  };

  const updateBanner = (updatedBanner: Banner) => {
    setDb(prevDb => ({
      ...prevDb,
      banners: prevDb.banners.map(b => b.id === updatedBanner.id ? updatedBanner : b),
    }));
  };

  const deleteBanner = (bannerId: number) => {
    setDb(prevDb => ({
      ...prevDb,
      banners: prevDb.banners.filter(b => b.id !== bannerId),
    }));
  };
  
  const addLoginBackground = (imageUrl: string) => {
    setDb(prevDb => ({
      ...prevDb,
      loginBackgrounds: [...prevDb.loginBackgrounds, { imageUrl, id: generateUniqueId() }],
    }));
  };

  const deleteLoginBackground = (id: number) => {
    setDb(prevDb => ({
      ...prevDb,
      loginBackgrounds: prevDb.loginBackgrounds.filter(bg => bg.id !== id),
    }));
  };

  const addInvoice = (invoiceData: InvoiceData) => {
    setDb(prevDb => ({
      ...prevDb,
      invoices: [invoiceData, ...prevDb.invoices],
    }));
  };

  const addCategory = (category: string) => {
    const trimmedCategory = category.trim();
    setDb(prevDb => {
      if (trimmedCategory && !prevDb.categories.includes(trimmedCategory)) {
        return { ...prevDb, categories: [...prevDb.categories, trimmedCategory] };
      }
      return prevDb;
    });
  };

  const deleteCategory = (category: string) => {
    if (db.products.some(p => p.category === category)) {
        alert('لا يمكن حذف هذا الصنف لأنه مستخدم في منتج واحد على الأقل.');
        return;
    }
    setDb(prevDb => ({
      ...prevDb,
      categories: prevDb.categories.filter(c => c !== category),
    }));
  };
  
  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    setDb(prevDb => {
        const newOrder: Order = {
            ...orderData,
            id: `ORD-${Date.now()}`,
            date: new Date().toLocaleDateString('ar-AE', { year: 'numeric', month: 'short', day: 'numeric' }),
            status: 'pending',
        };
        return { ...prevDb, orders: [newOrder, ...prevDb.orders] };
    });
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
      setDb(prevDb => ({
        ...prevDb,
        orders: prevDb.orders.map(o => (o.id === orderId ? { ...o, status } : o)),
      }));
  };

  const isAdmin = user?.isAdmin || false;
  const userFavorites = (user && db.favorites[user.phone]) || [];

  const value = {
    user,
    allUsers: db.users,
    login,
    logout,
    isAdmin,
    favorites: userFavorites,
    toggleFavorite,
    products: db.products,
    addProduct,
    updateProduct,
    deleteProduct,
    hasCoupon,
    setHasCoupon,
    banners: db.banners,
    addBanner,
    updateBanner,
    deleteBanner,
    loginBackgrounds: db.loginBackgrounds,
    addLoginBackground,
    deleteLoginBackground,
    invoices: db.invoices,
    addInvoice,
    categories: db.categories,
    addCategory,
    deleteCategory,
    orders: db.orders,
    addOrder,
    updateOrderStatus,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
