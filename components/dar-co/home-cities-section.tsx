import Image from "next/image";
import Link from "next/link";
import { villePath } from "@/lib/routes";

const CITY_IMAGES = {
  marrakech: {
    src: "/images/marrakech-medina-sunset-mosque-view.webp",
    title: "Marrakech Medina Sunset View with Mosque Minaret",
    alt: "Sunset view over Marrakech Medina with traditional pink buildings and a mosque minaret in Morocco",
    caption: "Sunset over Marrakech Medina with traditional rooftops and a mosque minaret.",
  },
  casablanca: {
    src: "/images/casablanca-modern-business-district-tramway.webp",
    title: "Casablanca Modern Business District with Tramway",
    alt: "Modern business district in Casablanca with high-rise buildings, palm trees and a tramway line in Morocco",
    caption: "Modern Casablanca cityscape with palm-lined tramway and contemporary towers.",
  },
  rabat: {
    src: "/images/rabat-grand-theatre-morocco-bouregreg.webp",
    title: "Rabat Grand Theatre and Bouregreg View in Morocco",
    alt: "View of the Grand Theatre of Rabat with the Bouregreg river and modern skyline in Morocco",
    caption: "Grand Theatre of Rabat with the Bouregreg river and modern city skyline.",
  },
  tanger: {
    src: "/images/tanger-beach-promenade-night-view.webp",
    title: "Tanger Beach Promenade at Night in Morocco",
    alt: "Night view of tanger beach promenade with palm trees, coastal road and illuminated waterfront in Morocco",
    caption: "Tanger beachfront promenade at night with palm-lined roads and coastal lights.",
  },
  agadir: {
    src: "/images/agadir-beach-morocco-hill-view.webp",
    title: "Agadir Beach in Morocco with Iconic Hill View",
    alt: "Wide view of Agadir beach in Morocco with sandy shoreline, blue ocean and the famous hill inscription in the background",
    caption: "Agadir beach with golden sand, blue Atlantic water and the iconic hill overlooking the city.",
  },
} as const;

export function HomeCitiesSection() {
  return (
    <section className="bg-surface px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-extrabold text-primary">
            Explorez le Royaume
          </h2>
          <p className="mx-auto max-w-2xl text-outline-variant">
            Découvrez les destinations les plus prisées du Maroc, de
            l&apos;effervescence de Casablanca à la quiétude de Marrakech.
          </p>
        </div>
        <div className="grid h-auto grid-cols-1 gap-6 md:h-[700px] md:grid-cols-4 md:grid-rows-2">
          <Link
            href={villePath("marrakech")}
            className="group relative min-h-[280px] overflow-hidden rounded-[2.5rem] md:col-span-2 md:row-span-2"
          >
            <Image
              src={CITY_IMAGES.marrakech.src}
              alt={CITY_IMAGES.marrakech.alt}
              title={CITY_IMAGES.marrakech.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-extrabold">Marrakech</h3>
              <p className="opacity-80">154 Propriétés disponibles</p>
            </div>
            <span
              className="absolute bottom-10 right-10 inline-flex items-center justify-center rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-white/20 md:text-base"
              aria-hidden
            >
              Explorer →
            </span>
            <span className="sr-only">{CITY_IMAGES.marrakech.caption}</span>
          </Link>
          <Link
            href={villePath("casablanca")}
            className="group relative min-h-[200px] overflow-hidden rounded-[2.5rem] md:col-span-2"
          >
            <Image
              src={CITY_IMAGES.casablanca.src}
              alt={CITY_IMAGES.casablanca.alt}
              title={CITY_IMAGES.casablanca.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-extrabold">Casablanca</h3>
              <p className="opacity-80">98 Propriétés disponibles</p>
            </div>
            <span className="sr-only">{CITY_IMAGES.casablanca.caption}</span>
          </Link>
          <Link
            href={villePath("tanger")}
            className="group relative min-h-[200px] overflow-hidden rounded-[2.5rem]"
          >
            <Image
              src={CITY_IMAGES.tanger.src}
              alt={CITY_IMAGES.tanger.alt}
              title={CITY_IMAGES.tanger.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-xl font-extrabold">Tanger</h3>
            </div>
            <span className="sr-only">{CITY_IMAGES.tanger.caption}</span>
          </Link>
          <Link
            href={villePath("rabat")}
            className="group relative min-h-[200px] overflow-hidden rounded-[2.5rem]"
          >
            <Image
              src={CITY_IMAGES.rabat.src}
              alt={CITY_IMAGES.rabat.alt}
              title={CITY_IMAGES.rabat.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-xl font-extrabold">Rabat</h3>
            </div>
            <span className="sr-only">{CITY_IMAGES.rabat.caption}</span>
          </Link>

        </div>

        <div className="mt-10">
          <Link
            href={villePath("agadir")}
            className="group relative block min-h-[260px] overflow-hidden rounded-[2.5rem] ring-1 ring-black/8 shadow-[0_18px_60px_-35px_rgba(0,51,49,0.45)] md:min-h-[320px] lg:min-h-[360px]"
            aria-label="Découvrir Agadir"
          >
            <Image
              src={CITY_IMAGES.agadir.src}
              alt={CITY_IMAGES.agadir.alt}
              title={CITY_IMAGES.agadir.title}
              fill
              className="object-cover object-[50%_62%] transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/15 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
                Nouvelle destination
              </p>
              <h3 className="mt-1 font-headline text-4xl font-extrabold md:text-5xl">
                Agadir
              </h3>
              <p className="mt-2 max-w-lg text-sm text-white/88 md:text-base">
                Villas contemporaines, vues mer et douceur Atlantique.
              </p>
            </div>
            <span
              className="absolute bottom-8 right-8 inline-flex items-center justify-center rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-white/20 md:text-base"
              aria-hidden
            >
              Explorer →
            </span>
            <span className="sr-only">{CITY_IMAGES.agadir.caption}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
