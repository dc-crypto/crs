"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/lib/AppContext";
import { SERVICES, CONCIERGE_WHATSAPP } from "@/lib/data";

const SECTION_TARGETS: Record<string, string> = {
  groceries: "despensa",
  transportation: "transporte",
};

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Services() {
  const { t, locale } = useApp();

  return (
    <section id="servicios" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow">{t("servicesEyebrow")}</p>
        <h2 className="h2 mt-4 text-primary">{t("servicesTitle")}</h2>
        <p className="lede mt-3 max-w-xl text-muted-foreground">{t("servicesSubtitle")}</p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const target = SECTION_TARGETS[service.id];
            const whatsappUrl =
              "https://wa.me/" +
              CONCIERGE_WHATSAPP +
              "?text=" +
              encodeURIComponent(`Hi, I'd like to book: ${service.titleEn}`);

            return (
              <button
                key={service.id}
                onClick={() => (target ? scrollToSection(target) : window.open(whatsappUrl, "_blank"))}
                className="group relative overflow-hidden rounded-xl text-left"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={service.image}
                    alt={service.titleEn}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-display text-xl text-white">
                      {locale === "en" ? service.titleEn : service.titleEs}
                    </p>
                    <p className="mt-1 max-w-xs text-sm text-white/80">
                      {locale === "en" ? service.descriptionEn : service.descriptionEs}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
