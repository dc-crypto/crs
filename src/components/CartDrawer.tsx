"use client";

import { Minus, Plus, X } from "lucide-react";
import { useApp } from "@/lib/AppContext";
import { PRODUCTS } from "@/lib/data";

export default function CartDrawer() {
  const { t, cartOpen, setCartOpen, cart, setQty, cartItemCount, cartTotalMxn } = useApp();

  const lines = cart
    .map((line) => ({ line, product: PRODUCTS.find((p) => p.id === line.productId) }))
    .filter((entry): entry is { line: typeof entry.line; product: NonNullable<typeof entry.product> } => Boolean(entry.product));

  return (
    <>
      <div
        onClick={() => setCartOpen(false)}
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${cartOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-card shadow-soft transition-transform duration-300 ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <p className="font-display text-xl text-primary">{t("cartTitle")}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {lines.length} {t("cartItemsSuffix")} · {cartItemCount} {t("cartQtySuffix")}
            </p>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("emptyCart")}</p>
          ) : (
            <ul className="space-y-5">
              {lines.map(({ line, product }) => (
                <li key={product.id} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-base text-primary">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.unit} · ${product.priceMxn.toLocaleString("en-US")} MXN
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => setQty(product.id, line.qty - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-border hover:border-primary/40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-semibold">{line.qty}</span>
                      <button
                        onClick={() => setQty(product.id, line.qty + 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-border hover:border-primary/40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="shrink-0 font-semibold text-foreground">
                    ${(product.priceMxn * line.qty).toLocaleString("en-US")} MXN
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{t("subtotal")}</span>
            <span className="font-semibold">${cartTotalMxn.toLocaleString("en-US")} MXN</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-display text-lg text-primary">{t("grandTotal")}</span>
            <span className="font-display text-lg text-primary">${cartTotalMxn.toLocaleString("en-US")} MXN</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{t("paymentNote")}</p>
          <button
            disabled={lines.length === 0}
            className="mt-4 w-full rounded-md bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-primary-hover disabled:opacity-40"
          >
            {t("submitGroceryOrder")}
          </button>
        </div>
      </aside>
    </>
  );
}
