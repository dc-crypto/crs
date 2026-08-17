"use client";

import { useApp } from "@/lib/AppContext";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <p className="font-display text-2xl">{t("brand")}</p>
        <p className="mt-3 max-w-md text-primary-foreground/75">{t("footerTagline")}</p>
        <p className="mt-8 text-sm text-primary-foreground/60">© 2026 {t("brand")}. {t("footerRights")}</p>
      </div>
    </footer>
  );
}
