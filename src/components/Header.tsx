"use client";

import { MessageCircle, ShoppingBasket, User } from "lucide-react";
import { useApp } from "@/lib/AppContext";
import { CONCIERGE_WHATSAPP } from "@/lib/data";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Header() {
  const { t, locale, setLocale, guestName, cartItemCount, setCartOpen } = useApp();

  const whatsappUrl = "https://wa.me/" + CONCIERGE_WHATSAPP;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <button
          onClick={() => scrollToSection("inicio")}
          className="flex flex-col items-start text-left"
        >
          <span className="font-display text-xl font-medium text-primary">{t("brand")}</span>
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {t("brandTagline")}
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          <button onClick={() => scrollToSection("servicios")} className="text-sm text-foreground hover:text-primary">
            {t("navServices")}
          </button>
          <button onClick={() => scrollToSection("despensa")} className="text-sm text-foreground hover:text-primary">
            {t("navGroceries")}
          </button>
          <button onClick={() => scrollToSection("transporte")} className="text-sm text-foreground hover:text-primary">
            {t("navTransportation")}
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center overflow-hidden rounded-full border border-border text-xs font-semibold sm:flex">
            <button
              onClick={() => setLocale("en")}
              className={`px-3 py-1.5 transition-colors ${locale === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale("es")}
              className={`px-3 py-1.5 transition-colors ${locale === "es" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              ES
            </button>
          </div>

          <div className="hidden items-center gap-1.5 text-sm text-accent lg:flex">
            <User className="h-4 w-4" />
            <span>
              {t("guestPrefix")}: {guestName}
            </span>
          </div>

          <button
            onClick={() => setCartOpen(true)}
            aria-label="Grocery cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:border-primary/40"
          >
            <ShoppingBasket className="h-4 w-4" />
            {cartItemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.625rem] font-bold text-accent-foreground">
                {cartItemCount}
              </span>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">{t("whatsapp")}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
