import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const Ctx = createContext();
const LS_KEY = 'bv_guest_cart';

const getGuestCart = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
  catch { return []; }
};
const saveGuestCart = c => localStorage.setItem(LS_KEY, JSON.stringify(c));

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (user && !synced) {
      const guest = getGuestCart();
      if (guest.length > 0) {
        api.post('/users/cart/sync', {
          items: guest.map(i => ({ productId: i.product._id || i.product, quantity: i.quantity }))
        }).then(({ data }) => {
          setCart(data);
          localStorage.removeItem(LS_KEY);
          setSynced(true);
        }).catch(() => {
          api.get('/users/cart').then(({ data }) => { setCart(data); setSynced(true); });
        });
      } else {
        api.get('/users/cart').then(({ data }) => { setCart(data); setSynced(true); });
      }
    }
    if (!user) { setCart(getGuestCart()); setSynced(false); }
  }, [user]);

  const addToCart = async (product) => {
    if (user) {
      const { data } = await api.post('/users/cart', { productId: product._id });
      setCart(data);
    } else {
      const gc = getGuestCart();
      const ex = gc.find(i => (i.product._id || i.product) === product._id);
      const updated = ex
        ? gc.map(i => (i.product._id || i.product) === product._id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...gc, { product, quantity: 1 }];
      saveGuestCart(updated);
      setCart(updated);
    }
    toast.success('Agregado al carrito');
  };

  const removeFromCart = async (productId) => {
    if (user) {
      const { data } = await api.delete(`/users/cart/${productId}`);
      setCart(data);
    } else {
      const updated = getGuestCart().filter(i => (i.product._id || i.product) !== productId);
      saveGuestCart(updated);
      setCart(updated);
    }
  };

  const updateQty = async (productId, quantity) => {
    if (quantity < 1) return removeFromCart(productId);
    if (user) {
      const { data } = await api.put(`/users/cart/${productId}`, { quantity });
      setCart(data);
    } else {
      const updated = getGuestCart().map(i =>
        (i.product._id || i.product) === productId ? { ...i, quantity } : i
      );
      saveGuestCart(updated);
      setCart(updated);
    }
  };

  const clearCart = async () => {
    if (user) await api.delete('/users/cart');
    localStorage.removeItem(LS_KEY);
    setCart([]);
  };

  const cartTotal = cart.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <Ctx.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount }}>
      {children}
    </Ctx.Provider>
  );
};

export const useCart = () => useContext(Ctx);
