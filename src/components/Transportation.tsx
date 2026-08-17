"use client";

import Image from "next/image";
import { useApp } from "@/lib/AppContext";
import { VEHICLES, CONCIERGE_WHATSAPP } from "@/lib/data";

export default function Transportation() {
  const { t, locale } = useApp();

  return (
    <section id="transporte" className="section-pad border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow">{t("transportationEyebrow")}</p>
        <h2 className="h2 mt-5 text-foreground">{t("transportationTitle")}</h2>
        <p className="lede mt-3 max-w-xl text-muted-foreground">{t("transportationSubtitle")}</p>

        <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
          {VEHICLES.map((vehicle) => {
            const whatsappUrl =
              "https://wa.me/" +
              CONCIERGE_WHATSAPP +
              "?text=" +
              encodeURIComponent(`Hi, I'd like to book the ${vehicle.name} transportation.`);
            return (
              <div key={vehicle.id} className="flex flex-col bg-background">
                <div className="relative aspect-[4/3] w-full">
                  <Image src={vehicle.image} alt={vehicle.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <p className="font-display text-2xl text-foreground">{vehicle.name}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {locale === "en" ? vehicle.capacityEn : vehicle.capacityEs}
                  </p>
                  <div className="my-6 h-px w-10 bg-accent" />
                  <p className="font-display text-3xl text-foreground">
                    ${vehicle.priceMxn.toLocaleString("en-US")} MXN
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {t("oneWay")}
                  </p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-primary mt-8 w-fit">
                    {t("bookTransportationNow")}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
