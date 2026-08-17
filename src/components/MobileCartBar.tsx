"use client";

import { ShoppingBasket } from "lucide-react";
import { useApp } from "@/lib/AppContext";

export default function MobileCartBar() {
  const { t, cartItemCount, cartTotalMxn, setCartOpen } = useApp();
  const visible = cartItemCount > 0;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur transition-transform duration-300 ease-out lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <button
        onClick={() => setCartOpen(true)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4"
      >
        <span className="flex items-center gap-2.5">
          <ShoppingBasket className="h-4 w-4 text-accent" />
          <span className="text-left">
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t("groceryListButton")}
            </span>
            <span className="block font-display text-base text-foreground">
              ${cartTotalMxn.toLocaleString("en-US")} MXN
            </span>
          </span>
        </span>
        <span className="btn-pill btn-pill-primary !py-2.5">{t("mobileCartCta")}</span>
      </button>
    </div>
  );
}
