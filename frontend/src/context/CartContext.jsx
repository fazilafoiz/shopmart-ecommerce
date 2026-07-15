import { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchCart();
    else setCartItems([]);
  }, [user]);

  const fetchCart = async () => {
    try {
      const { data } = await api.getCart();
      setCartItems(data.items || []);
    } catch (e) { console.error(e); }
  };

  const addItem = async (productId, qty = 1) => {
    setLoading(true);
    try {
      const { data } = await api.addToCart({ productId, qty });
      setCartItems(data.items || []);
    } finally { setLoading(false); }
  };

  const removeItem = async (productId) => {
    const { data } = await api.removeFromCart(productId);
    setCartItems(data.items || []);
  };

  const clearCartItems = async () => {
    await api.clearCart();
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);
  const cartTotal = cartItems.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, cartCount, cartTotal, loading, addItem, removeItem, clearCartItems, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
