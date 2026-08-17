"use client";

import { useApp } from "@/lib/AppContext";
import { VEHICLES, CONCIERGE_WHATSAPP } from "@/lib/data";

export default function Transportation() {
  const { t, locale } = useApp();

  return (
    <section id="transporte" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow">{t("transportationEyebrow")}</p>
        <h2 className="h2 mt-4 text-primary">{t("transportationTitle")}</h2>
        <p className="lede mt-3 max-w-xl text-muted-foreground">{t("transportationSubtitle")}</p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {VEHICLES.map((vehicle) => {
            const whatsappUrl =
              "https://wa.me/" +
              CONCIERGE_WHATSAPP +
              "?text=" +
              encodeURIComponent(`Hi, I'd like to book the ${vehicle.name} transportation.`);
            return (
              <div key={vehicle.id} className="rounded-xl border border-border bg-card p-6">
                <p className="font-display text-2xl text-primary">{vehicle.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {locale === "en" ? vehicle.capacityEn : vehicle.capacityEs}
                </p>
                <div className="my-5 border-t border-border" />
                <p className="font-display text-3xl text-primary">
                  ${vehicle.priceMxn.toLocaleString("en-US")} MXN
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {t("oneWay")}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full rounded-md bg-primary px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-primary-hover"
                >
                  {t("bookTransportationNow")}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
