"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { DAR_CO_HOME_IMAGES } from "./home-images";
import { MaterialIcon } from "./material-icon";

export function HomeHeroSection() {
  const router = useRouter();
  const [transaction, setTransaction] = useState<"vente" | "location">("vente");
  const [city, setCity] = useState("Marrakech");
  const [type, setType] = useState("Riad");

  const typeParam = useMemo(() => {
    if (type === "Villa de Luxe") return "Villa";
    return type;
  }, [type]);

  const onSearch = () => {
    const base = transaction === "vente" ? ROUTES.aVendre : ROUTES.aLouer;
    const qs = new URLSearchParams();
    if (city) qs.set("city", city);
    if (typeParam) qs.set("type", typeParam);
    const url = qs.toString() ? `${base}?${qs.toString()}` : base;
    router.push(url);
  };

  return (
    <section className="relative flex min-h-[70dvh] items-center px-6 pb-24 pt-20 md:min-h-[78vh] md:px-12 md:pb-28 lg:min-h-[82vh] lg:pb-32">
      <div className="absolute inset-0 z-0">
        <Image
          src={DAR_CO_HOME_IMAGES.hero}
          alt="Cour intérieure d'un riad marocain de luxe"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-r from-primary/60 to-transparent" />
      </div>
      <div className="relative z-10 max-w-4xl">
        <h1 className="mb-8 text-5xl font-extrabold leading-[1.1] tracking-tight text-white md:text-7xl">
          L&apos;Art de Vivre <br />
          <span className="text-secondary-fixed">Marocain.</span>
        </h1>
        <div className="flex max-w-4xl flex-col items-center gap-2 rounded-3xl border border-white/20 bg-surface-container-lowest/90 p-2 shadow-2xl backdrop-blur-xl md:flex-row md:gap-4 md:rounded-full md:p-4">
          <div className="flex w-full border-outline-variant/30 px-6 py-3 md:w-auto md:border-r">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Transaction
              </label>
              <select
                value={transaction}
                onChange={(e) =>
                  setTransaction(e.target.value === "location" ? "location" : "vente")
                }
                className="cursor-pointer border-none bg-transparent p-0 font-bold text-primary focus:ring-0"
              >
                <option value="vente">Acheter</option>
                <option value="location">Louer</option>
              </select>
            </div>
          </div>
          <div className="flex w-full border-outline-variant/30 px-6 py-3 md:w-auto md:border-r">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Ville
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="cursor-pointer border-none bg-transparent p-0 font-bold text-primary focus:ring-0"
              >
                <option value="Marrakech">Marrakech</option>
                <option value="Casablanca">Casablanca</option>
                <option value="Tanger">Tanger</option>
                <option value="Agadir">Agadir</option>
              </select>
            </div>
          </div>
          <div className="flex w-full px-6 py-3 md:w-auto md:border-r md:border-outline-variant/30">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="cursor-pointer border-none bg-transparent p-0 font-bold text-primary focus:ring-0"
              >
                <option value="Riad">Riad</option>
                <option value="Villa de Luxe">Villa de Luxe</option>
                <option value="Appartement">Appartement</option>
                <option value="Terrain">Terrain</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary px-10 font-bold text-on-primary transition-transform hover:scale-[1.02] md:w-auto"
            onClick={onSearch}
          >
            <MaterialIcon name="search" />
            Rechercher
          </button>
        </div>
      </div>
    </section>
  );
}
