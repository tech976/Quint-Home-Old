"use client";

/**
 * Quint Home — Cart context.
 *
 * A Client-only cart that persists to localStorage. SSR-safe (guards `window`).
 * Lines are combined by (productId + subscribe), so adding the same scent twice
 * — at the same subscribe state — increments quantity rather than splitting.
 *
 * Other agents consume this via `@/lib/cart/use-cart`. The shape is part of the
 * integration contract; do not break it without coordinating.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/shopify/types";

export type CartLine = {
  id: string;
  product: Product;
  quantity: number;
  subscribe: boolean;
};

type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotal: number;
  addItem: (
    product: Product,
    opts?: { quantity?: number; subscribe?: boolean },
  ) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  remove: (lineId: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "quint_home_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

function makeLineId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `line_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function readStorage(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    // Light shape guard; trust the rest (we own the writer).
    return parsed.filter(
      (l): l is CartLine =>
        !!l &&
        typeof l === "object" &&
        typeof (l as CartLine).id === "string" &&
        typeof (l as CartLine).quantity === "number" &&
        typeof (l as CartLine).subscribe === "boolean" &&
        !!(l as CartLine).product,
    );
  } catch {
    return [];
  }
}

function writeStorage(items: CartLine[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Swallow quota / privacy-mode errors — cart still works in memory.
  }
}

export function CartProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [items, setItems] = useState<CartLine[]>([]);
  const hydratedRef = useRef(false);

  // Hydrate from localStorage on mount.
  useEffect(() => {
    setItems(readStorage());
    hydratedRef.current = true;
  }, []);

  // Persist on every change — but only after the initial hydration pass,
  // so we don't immediately overwrite storage with an empty array on first render.
  useEffect(() => {
    if (!hydratedRef.current) return;
    writeStorage(items);
  }, [items]);

  const addItem = useCallback<CartContextValue["addItem"]>(
    (product, opts) => {
      const quantity = Math.max(1, opts?.quantity ?? 1);
      const subscribe = opts?.subscribe ?? false;

      setItems((prev) => {
        const existing = prev.find(
          (line) => line.product.id === product.id && line.subscribe === subscribe,
        );
        if (existing) {
          return prev.map((line) =>
            line.id === existing.id
              ? { ...line, quantity: line.quantity + quantity }
              : line,
          );
        }
        return [
          ...prev,
          { id: makeLineId(), product, quantity, subscribe },
        ];
      });
    },
    [],
  );

  const updateQuantity = useCallback<CartContextValue["updateQuantity"]>(
    (lineId, quantity) => {
      setItems((prev) => {
        if (quantity <= 0) {
          return prev.filter((line) => line.id !== lineId);
        }
        return prev.map((line) =>
          line.id === lineId ? { ...line, quantity } : line,
        );
      });
    },
    [],
  );

  const remove = useCallback<CartContextValue["remove"]>((lineId) => {
    setItems((prev) => prev.filter((line) => line.id !== lineId));
  }, []);

  const clear = useCallback<CartContextValue["clear"]>(() => {
    setItems([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = items.reduce((sum, line) => {
      const unit = line.product.price.amount;
      const lineTotal = unit * line.quantity;
      // Subscribe & Save: 10% off recurring orders.
      return sum + (line.subscribe ? Math.round(lineTotal * 0.9) : lineTotal);
    }, 0);

    return {
      items,
      count,
      subtotal,
      addItem,
      updateQuantity,
      remove,
      clear,
    };
  }, [items, addItem, updateQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a <CartProvider>.");
  }
  return ctx;
}
