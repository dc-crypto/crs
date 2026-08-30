"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { PROPERTIES } from "@/lib/data";

export default function Registration() {
  const { t, locale, setGuestName } = useApp();
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [flightInfo, setFlightInfo] = useState("");
  const [adults, setAdults] = useState("");
  const [children, setChildren] = useState("");

  return (
    <section id="registro" className="section-pad border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow">{t("registrationEyebrow")}</p>
        <h2 className="h2 mt-5 text-foreground">{t("registrationTitle")}</h2>
        <p className="lede mt-3 max-w-xl text-muted-foreground">{t("registrationSubtitle")}</p>

        <div className="mt-12 flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-xl text-background">
            1
          </span>
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-accent">
              {t("step")} 1
            </p>
            <p className="mt-0.5 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
              {t("yourProperty")}
            </p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTIES.map((property) => {
            const isSelected = selectedProperty === property.id;
            return (
              <button
                key={property.id}
                onClick={() => setSelectedProperty(property.id)}
                className={`group relative aspect-[4/3] w-full overflow-hidden text-left transition-all duration-300 ${
                  isSelected ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""
                }`}
              >
                <Image
                  src={property.image}
                  alt={`${property.location} - ${property.name}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                {isSelected && (
                  <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-soft">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-white/80">
                    {locale === "en" ? property.location : property.locationEs}
                  </p>
                  <p className="mt-1 font-display text-lg text-white">{property.name}</p>
                  {isSelected && (
                    <p className="mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-accent">
                      {t("selected")}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-xl text-background">
            2
          </span>
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-accent">
              {t("step")} 2
            </p>
            <p className="mt-0.5 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
              {t("yourDetails")}
            </p>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (fullName.trim()) setGuestName(fullName.trim());
            document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <Field label={t("fullName")} placeholder={t("fullNamePlaceholder")} value={fullName} onChange={setFullName} />
          <Field label={t("email")} placeholder={t("emailPlaceholder")} type="email" value={email} onChange={setEmail} />
          <Field label={t("phone")} placeholder={t("phonePlaceholder")} type="tel" value={phone} onChange={setPhone} />
          <Field label={t("flightInfo")} placeholder={t("flightInfoPlaceholder")} value={flightInfo} onChange={setFlightInfo} />
          <Field label={t("adults")} placeholder="0" type="number" value={adults} onChange={setAdults} />
          <Field label={t("childrenUnder10")} placeholder="0" type="number" value={children} onChange={setChildren} />

          <button type="submit" className="btn-pill btn-pill-primary mt-2 sm:col-span-2 sm:w-fit">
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
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-0 border-b border-border bg-transparent px-0 py-3 text-base outline-none placeholder:text-muted-foreground/50 transition-colors focus:border-accent"
      />
    </label>
  );
}
