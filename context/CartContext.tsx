// Tempat penyimpanan data global untuk keranjang belanja dan barang favorit
import { createContext, useState, useContext } from "react";

const CartContext = createContext<any>(null);

export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);
  const [liked, setLiked] = useState<any[]>([]);

  const addToCart = (product: any) => setCart((prev) => prev.some(item => item.id === product.id) ? prev : [...prev, product]);
  const removeFromCart = (id: any) => setCart((prev) => prev.filter((item) => item.id !== id));
  const isInCart = (id: any) => cart.some(item => item.id === id);

  const addToLiked = (product: any) => setLiked((prev) => [...prev, product]);
  const removeFromLiked = (id: any) => setLiked((prev) => prev.filter(i => i.id !== id));
  const isLiked = (id: any) => liked.some(i => i.id === id);

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, removeFromCart, isInCart, liked, setLiked, addToLiked, removeFromLiked, isLiked }}>
      {children}
    </CartContext.Provider>
  );
}
export const useCart = () => useContext(CartContext);