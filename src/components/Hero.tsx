"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { HERO_IMAGES, SERVICES } from "@/lib/data";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const { t, locale } = useApp();
  const [slide, setSlide] = useState(0);

  return (
    <section id="inicio" className="relative flex min-h-[92vh] items-end overflow-hidden bg-foreground">
      {HERO_IMAGES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`absolute inset-0 object-cover transition-opacity duration-700 ${i === slide ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />

      <div className="relative w-full">
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-32 sm:pb-14">
          <p className="eyebrow text-white/80">{t("heroEyebrow")}</p>
          <h1 className="h1 mt-4 max-w-2xl text-white">{t("heroTitle")}</h1>
          <p className="mt-3 max-w-xl font-display text-xl text-white/90 sm:text-2xl">{t("heroSubtitle")}</p>
          <p className="lede mt-4 max-w-xl text-white/75">{t("heroBody")}</p>

          <button
            onClick={() => scrollToSection("registro")}
            className="mt-7 inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-accent-foreground hover:opacity-90"
          >
            {t("heroCta")}
          </button>
        </div>

        <div className="border-t border-white/15">
          <div className="no-scrollbar mx-auto flex max-w-7xl gap-8 overflow-x-auto px-6 py-5">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => scrollToSection("servicios")}
                className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 hover:text-white"
              >
                {locale === "en" ? service.titleEn : service.titleEs}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pb-6">
          <div className="flex gap-2">
            {HERO_IMAGES.map((src, i) => (
              <button
                key={src}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1 w-8 rounded-full transition-colors ${i === slide ? "bg-accent" : "bg-white/30"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSlide((slide - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)}
              aria-label={t("heroPrevSlide")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setSlide((slide + 1) % HERO_IMAGES.length)}
              aria-label={t("heroNextSlide")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
