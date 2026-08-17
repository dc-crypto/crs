"use client";

import Image from "next/image";
import { ChevronRight, Minus, Plus, ShoppingBasket } from "lucide-react";
import { useRef, useState } from "react";
import { useApp } from "@/lib/AppContext";
import { GROCERY_CATEGORIES, PRODUCTS } from "@/lib/data";

export default function Groceries() {
  const { t, locale, cart, setQty, cartTotalMxn, setCartOpen } = useApp();
  const [activeCategory, setActiveCategory] = useState(GROCERY_CATEGORIES[0].id);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const tabsRef = useRef<HTMLDivElement>(null);

  const category = GROCERY_CATEGORIES.find((c) => c.id === activeCategory)!;
  const products = PRODUCTS.filter((p) => p.categoryId === activeCategory);

  function qtyFor(productId: string) {
    return cart.find((line) => line.productId === productId)?.qty ?? 0;
  }

  function handleTabsScroll() {
    const el = tabsRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setShowScrollHint(!atEnd);
  }

  return (
    <section id="despensa" className="section-pad border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{t("groceriesEyebrow")}</p>
            <h2 className="h2 mt-5 text-foreground">{t("groceriesTitle")}</h2>
            <p className="lede mt-3 max-w-xl text-muted-foreground">{t("groceriesSubtitle1")}</p>
            <p className="mt-1 max-w-xl text-muted-foreground">{t("groceriesSubtitle2")}</p>
          </div>
          <button onClick={() => setCartOpen(true)} className="btn-pill btn-pill-outline shrink-0">
            <ShoppingBasket className="h-4 w-4" />
            {t("groceryListButton")} · ${cartTotalMxn.toLocaleString("en-US")} MXN
          </button>
        </div>

        <div className="relative mt-12">
          <div
            ref={tabsRef}
            onScroll={handleTabsScroll}
            role="tablist"
            className="no-scrollbar flex gap-2 overflow-x-auto"
          >
            {GROCERY_CATEGORIES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={c.id === activeCategory}
                onClick={() => setActiveCategory(c.id)}
                className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  c.id === activeCategory
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40"
                }`}
              >
                {locale === "en" ? c.nameEn : c.nameEs}
              </button>
            ))}
          </div>
          {showScrollHint && (
            <div className="pointer-events-none absolute right-0 top-0 flex h-full w-14 items-center justify-end bg-gradient-to-l from-background to-transparent lg:hidden">
              <ChevronRight className="h-4 w-4 animate-pulse text-accent" />
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            const qty = qtyFor(product.id);
            return (
              <div key={product.id} className="group relative aspect-square w-full overflow-hidden">
                <Image
                  src={product.image ?? category.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="font-display text-base leading-tight text-white">{product.name}</p>
                  <p className="mt-0.5 text-xs text-white/70">{product.unit}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">${product.priceMxn.toLocaleString("en-US")} MXN</p>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setQty(product.id, qty - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 text-white hover:border-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-3 text-center text-xs font-semibold text-white">{qty}</span>
                      <button
                        onClick={() => setQty(product.id, qty + 1)}
                        aria-label="Increase quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 text-white hover:border-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
