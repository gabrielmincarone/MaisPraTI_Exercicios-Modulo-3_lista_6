import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const savedCart = localStorage.getItem('cart');
    
    if (savedTheme) setIsDark(savedTheme === 'dark');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const toggleTheme = () => setIsDark(!isDark);

  const addToCart = (productId) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
  };

  const getCartCount = () => cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      isDark,
      toggleTheme,
      cart,
      addToCart,
      getCartCount
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};