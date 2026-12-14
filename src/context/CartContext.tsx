"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { ProductItem } from "@/data/products";

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface AppUIContextValue {
  items: CartEntry[];
  itemCount: number;
  subtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addItem: (product: ProductItem, qty?: number) => void;
  updateQuantity: (slug: string, qty: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
}

const AppUIContext = createContext<AppUIContextValue | null>(null);

export function AppUIProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Hydrate cart from sessionStorage on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("wgm_demo_cart");
      if (saved) {
        const parsed = JSON.parse(saved) as CartEntry[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem("wgm_demo_cart", JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  // Global Cmd/Ctrl+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const addItem = useCallback((product: ProductItem, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.slug === product.slug);
      if (existing) {
        return prev.map((entry) =>
          entry.product.slug === product.slug
            ? { ...entry, quantity: entry.quantity + qty }
            : entry
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((slug: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((e) => e.product.slug !== slug));
      return;
    }
    setItems((prev) =>
      prev.map((e) => (e.product.slug === slug ? { ...e, quantity: qty } : e))
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((e) => e.product.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = items.reduce((sum, e) => sum + e.quantity, 0);
  const subtotal = items.reduce((sum, e) => sum + e.product.price * e.quantity, 0);

  return (
    <AppUIContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        isCartOpen,
        isSearchOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </AppUIContext.Provider>
  );
}

export function useAppUI() {
  const ctx = useContext(AppUIContext);
  if (!ctx) {
    throw new Error("useAppUI must be used within AppUIProvider");
  }
  return ctx;
}
