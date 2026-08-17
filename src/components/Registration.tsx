"use client";

import Image from "next/image";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { PROPERTIES } from "@/lib/data";

export default function Registration() {
  const { t, locale } = useApp();
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [fullName, setFullName] = useState("Eduardo Valerio");
  const [email, setEmail] = useState("Eduardo@crspuntamita.com");
  const [phone, setPhone] = useState("3221756692");
  const [flightInfo, setFlightInfo] = useState("AA #345 (2:53 PM)");
  const [adults, setAdults] = useState(12);
  const [children, setChildren] = useState(5);

  return (
    <section id="registro" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow">{t("registrationEyebrow")}</p>
        <h2 className="h2 mt-4 text-primary">{t("registrationTitle")}</h2>
        <p className="lede mt-3 max-w-xl text-muted-foreground">{t("registrationSubtitle")}</p>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {t("yourProperty")}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTIES.map((property) => (
            <button
              key={property.id}
              onClick={() => setSelectedProperty(property.id)}
              className={`group overflow-hidden rounded-xl border text-left transition-all duration-300 ease-out ${
                selectedProperty === property.id ? "border-primary shadow-soft" : "border-border hover:border-primary/40 hover:shadow-soft"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={property.image}
                  alt={`${property.location} - ${property.name}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {locale === "en" ? property.location : property.locationEs}
                </p>
                <p className="mt-1 font-display text-lg text-primary">{property.name}</p>
              </div>
            </button>
          ))}
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label={t("fullName")} value={fullName} onChange={setFullName} />
          <Field label={t("email")} type="email" value={email} onChange={setEmail} />
          <Field label={t("phone")} type="tel" value={phone} onChange={setPhone} />
          <Field label={t("flightInfo")} value={flightInfo} onChange={setFlightInfo} />
          <Field label={t("adults")} type="number" value={String(adults)} onChange={(v) => setAdults(Number(v) || 0)} />
          <Field label={t("childrenUnder10")} type="number" value={String(children)} onChange={(v) => setChildren(Number(v) || 0)} />

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-primary-hover sm:col-span-2 sm:w-auto"
          >
            {t("saveAndContinue")}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-card px-4 py-3 text-base outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}
