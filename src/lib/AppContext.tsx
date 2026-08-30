"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionary, type DictionaryKey } from "./dictionary";
import { PRODUCTS } from "./data";
import type { Locale } from "./types";

interface CartLine {
  productId: string;
  qty: number;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: DictionaryKey) => string;
  guestName: string;
  setGuestName: (name: string) => void;
  cart: CartLine[];
  setQty: (productId: string, qty: number) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  cartItemCount: number;
  cartTotalMxn: number;
}

const AppContext = createContext<AppContextValue | null>(null);

const LOCALE_KEY = "crs-locale";

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [guestName, setGuestName] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(LOCALE_KEY);
    if (stored === "en" || stored === "es") setLocaleState(stored);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(LOCALE_KEY, next);
  }, []);

  const t = useCallback((key: DictionaryKey) => dictionary[locale][key], [locale]);

  const setQty = useCallback((productId: string, qty: number) => {
    setCart((prev) => {
      const clamped = Math.max(0, qty);
      const existing = prev.find((line) => line.productId === productId);
      if (!existing) {
        return clamped > 0 ? [...prev, { productId, qty: clamped }] : prev;
      }
      if (clamped === 0) return prev.filter((line) => line.productId !== productId);
      return prev.map((line) => (line.productId === productId ? { ...line, qty: clamped } : line));
    });
  }, []);

  const { cartItemCount, cartTotalMxn } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const line of cart) {
      const product = PRODUCTS.find((p) => p.id === line.productId);
      if (!product) continue;
      count += line.qty;
      total += product.priceMxn * line.qty;
    }
    return { cartItemCount: count, cartTotalMxn: total };
  }, [cart]);

  const value: AppContextValue = {
    locale,
    setLocale,
    t,
    guestName,
    setGuestName,
    cart,
    setQty,
    cartOpen,
    setCartOpen,
    cartItemCount,
    cartTotalMxn,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
