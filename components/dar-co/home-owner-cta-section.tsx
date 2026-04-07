import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { DAR_CO_HOME_IMAGES } from "./home-images";

const OWNER_CTA_IMAGE = {
  title: "Luxury Villa in Morocco with Pool and Mountain View",
  alt: "Luxury villa in Morocco with an infinity pool, terrace and panoramic mountain view at sunset",
  caption:
    "Luxury Moroccan villa with infinity pool and panoramic mountain landscape at sunset.",
  description:
    "This image shows a luxury villa in Morocco with a large terrace, infinity pool and panoramic views of the surrounding mountains and natural landscape at sunset. It is ideal for SEO content related to luxury real estate in Morocco, villas for sale, high-end property, holiday homes, mountain-view estates and premium lifestyle living.",
} as const;

export function HomeOwnerCtaSection() {
  return (
    <section className="bg-surface px-6 py-24 md:px-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem]">
        <div className="absolute inset-0">
          <figure className="m-0">
            <Image
              src={DAR_CO_HOME_IMAGES.ctaPool}
              alt={OWNER_CTA_IMAGE.alt}
              title={OWNER_CTA_IMAGE.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <figcaption className="sr-only">
              {OWNER_CTA_IMAGE.caption} {OWNER_CTA_IMAGE.description}
            </figcaption>
          </figure>
        </div>
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 mx-auto max-w-4xl px-8 py-20 text-center md:p-24">
          <h2 className="mb-6 text-4xl font-extrabold text-white md:text-5xl">
            Propriétaires : Confiez-nous votre bien d&apos;exception.
          </h2>
          <p className="mb-10 text-lg text-white/80">
            Submit Your Property - We&apos;ll Find Your Buyer. Bénéficiez de
            notre réseau international de clients qualifiés.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={ROUTES.vendreVotreBien}
              className="inline-flex items-center justify-center rounded-full bg-secondary px-10 py-5 text-center text-lg font-bold text-white transition-all hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Soumettre votre bien
            </Link>
            <Link
              href={ROUTES.aPropos}
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-10 py-5 text-center text-lg font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
