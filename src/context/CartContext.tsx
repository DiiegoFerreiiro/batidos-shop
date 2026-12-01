import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from '../types';
import { getProductById, precioFinal } from '../data/products';

interface CartContextValue {
  items: CartItem[];
  totalUnidades: number;
  totalPrecio: number;
  addItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  increase: (productId: number) => void;
  decrease: (productId: number) => void;
  clear: () => void;
}

const STORAGE_KEY = 'batidos-cart';
const CartContext = createContext<CartContextValue | undefined>(undefined);

const load = (): CartItem[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CartItem[];
    return parsed.filter((i) => getProductById(i.productId) && i.cantidad > 0);
  } catch {
    return [];
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const maxFor = (id: number) => getProductById(id)?.stock ?? 0;

  const value = useMemo<CartContextValue>(() => {
    const totalUnidades = items.reduce((s, i) => s + i.cantidad, 0);
    const totalPrecio = items.reduce((s, i) => {
      const p = getProductById(i.productId);
      return p ? s + precioFinal(p) * i.cantidad : s;
    }, 0);
    return {
      items,
      totalUnidades,
      totalPrecio,
      addItem: (id) =>
        setItems((prev) => {
          const found = prev.find((i) => i.productId === id);
          if (!found) return [...prev, { productId: id, cantidad: 1 }];
          return prev.map((i) =>
            i.productId === id ? { ...i, cantidad: Math.min(i.cantidad + 1, maxFor(id)) } : i,
          );
        }),
      removeItem: (id) => setItems((prev) => prev.filter((i) => i.productId !== id)),
      increase: (id) =>
        setItems((prev) =>
          prev.map((i) =>
            i.productId === id ? { ...i, cantidad: Math.min(i.cantidad + 1, maxFor(id)) } : i,
          ),
        ),
      decrease: (id) =>
        setItems((prev) =>
          prev.map((i) => (i.productId === id ? { ...i, cantidad: Math.max(1, i.cantidad - 1) } : i)),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}