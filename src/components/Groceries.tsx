"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBasket } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { GROCERY_CATEGORIES, PRODUCTS } from "@/lib/data";

export default function Groceries() {
  const { t, locale, cart, setQty, cartTotalMxn, setCartOpen } = useApp();
  const [activeCategory, setActiveCategory] = useState(GROCERY_CATEGORIES[0].id);

  const category = GROCERY_CATEGORIES.find((c) => c.id === activeCategory)!;
  const products = PRODUCTS.filter((p) => p.categoryId === activeCategory);

  function qtyFor(productId: string) {
    return cart.find((line) => line.productId === productId)?.qty ?? 0;
  }

  return (
    <section id="despensa" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{t("groceriesEyebrow")}</p>
            <h2 className="h2 mt-4 text-primary">{t("groceriesTitle")}</h2>
            <p className="lede mt-3 max-w-xl text-muted-foreground">{t("groceriesSubtitle1")}</p>
            <p className="mt-1 max-w-xl text-muted-foreground">{t("groceriesSubtitle2")}</p>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-primary hover:border-primary/40"
          >
            <ShoppingBasket className="h-4 w-4" />
            {t("groceryListButton")} · ${cartTotalMxn.toLocaleString("en-US")} MXN
          </button>
        </div>

        <div role="tablist" className="no-scrollbar mt-10 flex gap-2 overflow-x-auto">
          {GROCERY_CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === activeCategory}
              onClick={() => setActiveCategory(c.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                c.id === activeCategory
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {locale === "en" ? c.nameEn : c.nameEs}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            const qty = qtyFor(product.id);
            return (
              <div key={product.id} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-square w-full">
                  <Image src={category.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="font-display text-base text-primary">{product.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{product.unit}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-foreground">${product.priceMxn.toLocaleString("en-US")} MXN</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setQty(product.id, qty - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-foreground hover:border-primary/40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-semibold">{qty}</span>
                      <button
                        onClick={() => setQty(product.id, qty + 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-foreground hover:border-primary/40"
                      >
                        <Plus className="h-3.5 w-3.5" />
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
