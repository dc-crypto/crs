"use client";

import Image from "next/image";
import { useApp } from "@/lib/AppContext";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <Image src="/crs/assets/logo-crs-white.webp" alt="" width={44} height={44} className="h-11 w-11" />
        <p className="mt-5 font-display text-2xl">{t("brand")}</p>
        <p className="mt-3 max-w-md text-background/70">{t("footerTagline")}</p>
        <div className="mt-10 h-px w-16 bg-accent" />
        <p className="mt-6 text-sm text-background/55">© 2026 {t("brand")}. {t("footerRights")}</p>
      </div>
    </footer>
  );
}
