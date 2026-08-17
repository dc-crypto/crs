"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/AppContext";
import { HERO_IMAGES, SERVICES } from "@/lib/data";

const SLIDE_INTERVAL_MS = 5000;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const { t, locale } = useApp();
  const [slide, setSlide] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const servicesRef = useRef<HTMLDivElement>(null);

  const restartTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, SLIDE_INTERVAL_MS);
  }, []);

  useEffect(() => {
    restartTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [restartTimer]);

  function goToSlide(i: number) {
    setSlide(i);
    restartTimer();
  }

  function handleServicesScroll() {
    const el = servicesRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setShowScrollHint(!atEnd);
  }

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
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      <div className="relative w-full">
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-32 sm:pb-14">
          <p className="relative pl-9 text-xs font-semibold uppercase tracking-[0.32em] text-white/85">
            <span className="absolute left-0 top-1/2 h-px w-6 -translate-y-1/2 bg-white/70" />
            {t("heroEyebrow")}
          </p>
          <h1 className="h1 mt-5 max-w-2xl text-white">{t("heroTitle")}</h1>
          <p className="mt-3 max-w-xl font-display text-xl italic text-white/90 sm:text-2xl">{t("heroSubtitle")}</p>
          <p className="lede mt-4 max-w-xl text-white/75">{t("heroBody")}</p>

          <button onClick={() => scrollToSection("registro")} className="btn-pill btn-pill-primary mt-8">
            {t("heroCta")}
          </button>
        </div>

        <div className="relative border-t border-white/15">
          <div
            ref={servicesRef}
            onScroll={handleServicesScroll}
            className="no-scrollbar flex gap-8 overflow-x-auto px-6 py-5 sm:mx-auto sm:max-w-7xl"
          >
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => scrollToSection("servicios")}
                className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-white/75 hover:text-white"
              >
                {locale === "en" ? service.titleEn : service.titleEs}
              </button>
            ))}
          </div>
          {showScrollHint && (
            <div className="pointer-events-none absolute right-0 top-0 flex h-full w-14 items-center justify-end bg-gradient-to-l from-black/60 to-transparent sm:hidden">
              <ChevronRight className="h-4 w-4 animate-pulse text-white" />
            </div>
          )}
        </div>

        <div className="mx-auto hidden max-w-7xl items-center justify-between px-6 pb-6 lg:flex">
          <div className="flex gap-2">
            {HERO_IMAGES.map((src, i) => (
              <button
                key={src}
                onClick={() => goToSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-px w-8 rounded-full transition-colors ${i === slide ? "bg-accent" : "bg-white/30"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => goToSlide((slide - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)}
              aria-label={t("heroPrevSlide")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => goToSlide((slide + 1) % HERO_IMAGES.length)}
              aria-label={t("heroNextSlide")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="pb-6 lg:hidden" />
      </div>
    </section>
  );
}
