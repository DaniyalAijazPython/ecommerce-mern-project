import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCart, addToCart, updateCartItem, removeFromCart, clearCart } from '../api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart]       = useState({ items: [] });
  const [cartCount, setCartCount] = useState(0);

  const refreshCart = async () => {
    if (!user) { setCart({ items: [] }); setCartCount(0); return; }
    try {
      const { data } = await getCart();
      setCart(data);
      setCartCount(data.items.reduce((sum, i) => sum + i.qty, 0));
    } catch {
      setCart({ items: [] });
    }
  };

  useEffect(() => { refreshCart(); }, [user]);

  const addItem = async (productId, qty = 1) => {
    if (!user) throw new Error('login_required');
    await addToCart(productId, qty);
    await refreshCart();
  };

  const updateItem = async (productId, qty) => {
    await updateCartItem(productId, qty);
    await refreshCart();
  };

  const removeItem = async (productId) => {
    await removeFromCart(productId);
    await refreshCart();
  };

  const emptyCart = async () => {
    await clearCart();
    await refreshCart();
  };

  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, cartCount, subtotal, addItem, updateItem, removeItem, emptyCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
