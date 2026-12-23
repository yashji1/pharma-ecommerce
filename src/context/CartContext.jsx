import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productsBySlug } from "../data/products";
import { calcShippingPaise, MAX_QUANTITY_PER_ITEM } from "../../shared/pricing.js";

const STORAGE_KEY = "usk-cart-v1";
const CartContext = createContext(null);

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    // Drop anything that's no longer in the catalog or is malformed.
    return saved.filter(
      (i) => productsBySlug.has(i?.slug) && Number.isInteger(i.quantity) && i.quantity > 0
    );
  } catch {
    return [];
  }
}

const clampQty = (q) => Math.min(Math.max(Math.floor(q), 1), MAX_QUANTITY_PER_ITEM);

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((slug, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, quantity: clampQty(i.quantity + quantity) } : i
        );
      }
      return [...prev, { slug, quantity: clampQty(quantity) }];
    });
  }, []);

  const updateQuantity = useCallback((slug, quantity) => {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, quantity: clampQty(quantity) } : i)));
  }, []);

  const removeItem = useCallback((slug) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const lines = items.map((i) => {
      const product = productsBySlug.get(i.slug);
      return { ...i, product, lineTotalPaise: product.pricePaise * i.quantity };
    });
    const subtotalPaise = lines.reduce((sum, l) => sum + l.lineTotalPaise, 0);
    const shippingPaise = calcShippingPaise(subtotalPaise);
    return {
      lines,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotalPaise,
      shippingPaise,
      totalPaise: subtotalPaise + shippingPaise,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
