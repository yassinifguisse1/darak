import Image from "next/image";
import Link from "next/link";
import { villePath } from "@/lib/routes";
import { DAR_CO_HOME_IMAGES } from "./home-images";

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
              src={DAR_CO_HOME_IMAGES.cityMarrakech}
              alt="Marrakech"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-extrabold">Marrakech</h3>
              <p className="opacity-80">154 Propriétés disponibles</p>
            </div>
          </Link>
          <Link
            href={villePath("casablanca")}
            className="group relative min-h-[200px] overflow-hidden rounded-[2.5rem] md:col-span-2"
          >
            <Image
              src={DAR_CO_HOME_IMAGES.cityCasablanca}
              alt="Casablanca"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-extrabold">Casablanca</h3>
              <p className="opacity-80">98 Propriétés disponibles</p>
            </div>
          </Link>
          <Link
            href={villePath("tanger")}
            className="group relative min-h-[200px] overflow-hidden rounded-[2.5rem]"
          >
            <Image
              src={DAR_CO_HOME_IMAGES.cityTanger}
              alt="Tanger"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-xl font-extrabold">Tanger</h3>
            </div>
          </Link>
          <Link
            href={villePath("rabat")}
            className="group relative min-h-[200px] overflow-hidden rounded-[2.5rem]"
          >
            <Image
              src={DAR_CO_HOME_IMAGES.cityRabat}
              alt="Rabat"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-xl font-extrabold">Rabat</h3>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
