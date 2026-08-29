"use client";

import { useApp } from "@/lib/AppContext";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-background font-display text-sm font-semibold text-background">
          VC
        </span>
        <p className="mt-5 font-display text-2xl">{t("brand")}</p>
        <p className="mt-3 max-w-md text-background/70">{t("footerTagline")}</p>
        <div className="mt-10 h-px w-16 bg-accent" />
        <p className="mt-6 text-sm text-background/55">© 2026 {t("brand")}. {t("footerRights")}</p>
      </div>
    </footer>
  );
}
