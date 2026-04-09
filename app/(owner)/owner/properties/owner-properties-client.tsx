"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MaterialIcon } from "@/components/dar-co/material-icon";

type FilterId = "all" | "published" | "review" | "drafts";

type PropertyStatus =
  | "published"
  | "needs_changes"
  | "draft"
  | "under_review"
  | "sold";

type PropertyBase = {
  id: string;
  status: PropertyStatus;
  title: string;
  price: string;
  location: string;
};

type PropertyWithImage = PropertyBase & {
  status: Exclude<PropertyStatus, "draft">;
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
};

type PropertyDraft = PropertyBase & {
  status: "draft";
  progressPct: number;
};

type Property = PropertyWithImage | PropertyDraft;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "published", label: "Publié" },
  { id: "review", label: "En révision" },
  { id: "drafts", label: "Brouillons" },
];

/** Image URLs from Stitch export — Owner: My Properties List (e6f395ee4f604744a54d9fda7bed69e4). */
const IMG = {
  villaJasmine:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAtbyR4IqxLK2gW51-CA99b6uA8B8Do5pD5BHxoSLtmnH3m77hrC8oS9xAlMVtrpxKOBqW6-RfM3pwh1Ji1wGzbgMqTMKry7OShAQfb2q45NM3Jv0vJRGGntn9wAzwd1muJyiZLVrI9ABL3pjxzOytED67HuR8uNj1JmaJY4fTmuj7iXqC8mThoFceI4_s0XtrQSNLhEhyKzbUCS4n46YRYMUhuzD1MRDb-ryCiEHiQRdjI5Ai7WL2h1QZrJxSUK0EnZBPyGZKDQiM",
  atlasPeak:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDOQR7gtIFgaEACsF4AC1T5cdYEWd-QlPx8VGJouOqUgnh2WQ07nd7Qm02WqLvuCOArleHz7WBm9Ymb8gtCYP2WVlzj4ZY03-vweeWHXjFX-cYSiEUcQG1APXHx7AVFNWyv3AG3ImaH7UcDBReibVUFVi3qzxUvASojGQD5-IQ5dgasX-RgPb47tzvfvVjnqKyU7L-x58mWZh2qsZwKXPZ2S8GRs_Byo0AKrKjPpYch8Cntn6qkzqZRA6tKG2ZyrWBSGD79hWBhNf8",
  tangerMed:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCvSWCTXw3J_iGv3vxfzQpalFxPhfzsrI3kyUIt81R1xucmqiQ5l6IS_wKF--QUwe97WPBHpGxh0udSkY62hLELflBkSDT6o0yRyqkTMTFenOUGjCUtcUM92pLDf-qrjszSk13CVtX_qkATOlwtasmt9c9pCcjo7h1ead2-G6mbE_tafSmzPKwkSQqBM5MCIZ9xLTOqlzFpsuztTO0eARS1wYpyRQkkOXcn1fdtdP0jjzZE4IFUUSHlfh31kTKcPXvd2aytTvfPGqc",
  modernistCube:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA-7Ha8RujqBz9KfYp_jdJW5LZOTnsNEbTX8KFixwNcgH2bjRfVx_RWN5DmSCYJk-MTUR5hMHa5Q4SX-h6f7Z_rquv4k3OYnkE78KAsm9HnjKdwjYsLywee_vecYfw7hLfzyXbTn_M_2b1WCu37Lx-XBadUx5ibtV9o9kPM-dD3mmvPGzNyGgKn9OZdNSH0l-boykFOYXIDXyIv9CCEF_cIkvUlfiuxE2lxSd7G0T7pialJQS_VhGsb7tLd9oZVVd1NrmNYhlJY3cw",
} as const;

const PROPERTIES: Property[] = [
  {
    id: "1",
    status: "published",
    title: "Villa Jasmine Bloom",
    price: "€4.2M",
    location: "Palmeraie, Marrakech",
    imageSrc: IMG.villaJasmine,
    imageAlt: "Villa de prestige à Marrakech avec jardin et piscine",
  },
  {
    id: "2",
    status: "needs_changes",
    title: "Atlas Peak Residence",
    price: "€850k",
    location: "Agdal, Rabat",
    imageSrc: IMG.atlasPeak,
    imageAlt: "Résidence contemporaine avec vue sur l’Atlas",
    imageClassName: "grayscale-[30%]",
  },
  {
    id: "3",
    status: "draft",
    title: "Sans titre",
    price: "—",
    location: "Non spécifié",
    progressPct: 60,
  },
  {
    id: "4",
    status: "under_review",
    title: "Tanger Med Shores",
    price: "€2.1M",
    location: "Malabata, Tanger",
    imageSrc: IMG.tangerMed,
    imageAlt: "Villa front de mer à Tanger",
  },
  {
    id: "5",
    status: "sold",
    title: "Modernist Cube",
    price: "€1.1M",
    location: "Anfa, Casablanca",
    imageSrc: IMG.modernistCube,
    imageAlt: "Villa moderniste à Casablanca",
    imageClassName: "grayscale",
  },
];

const NEEDS_CHANGES_NOTE =
  "Veuillez fournir des images de meilleure résolution pour le salon principal.";

function badgeClasses(status: PropertyStatus): string {
  switch (status) {
    case "published":
      return "bg-emerald-100 text-emerald-900";
    case "needs_changes":
      return "bg-error-container text-on-error-container";
    case "draft":
      return "bg-surface-variant text-on-surface-variant";
    case "under_review":
      return "bg-secondary-container text-on-secondary-container";
    case "sold":
      return "bg-surface-variant text-on-surface-variant";
    default:
      return "";
  }
}

function badgeLabel(status: PropertyStatus): string {
  switch (status) {
    case "published":
      return "Publié";
    case "needs_changes":
      return "À corriger";
    case "draft":
      return "Brouillon";
    case "under_review":
      return "En révision";
    case "sold":
      return "Vendu";
    default:
      return "";
  }
}

function matchesFilter(p: Property, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "published") return p.status === "published";
  if (filter === "drafts") return p.status === "draft";
  if (filter === "review") return p.status === "under_review" || p.status === "needs_changes";
  return true;
}

export function OwnerPropertiesClient() {
  const [filter, setFilter] = useState<FilterId>("all");

  const visible = useMemo(
    () => PROPERTIES.filter((p) => matchesFilter(p, filter)),
    [filter],
  );

  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary">
            Mes biens
          </h1>
          <p className="mt-2 font-semibold text-on-surface-variant">
            Gérez votre portefeuille immobilier de prestige
          </p>
        </div>
        <div className="flex flex-wrap gap-2 lg:justify-end">
          <div className="flex flex-wrap gap-1 rounded-full bg-surface-container-highest p-1">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={[
                    "rounded-full px-5 py-2 text-sm transition-colors",
                    active
                      ? "bg-white font-extrabold text-primary shadow-sm"
                      : "font-semibold text-on-surface-variant hover:text-primary",
                  ].join(" ")}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-3xl bg-surface-container-low p-8 lg:col-span-8">
          <div className="relative z-10">
            <p className="mb-1 text-sm font-extrabold uppercase tracking-widest text-secondary">
              Performance globale
            </p>
            <h2 className="font-headline text-3xl font-extrabold text-primary">
              Croissance du portefeuille
            </h2>
            <div className="mt-6 flex flex-wrap gap-x-12 gap-y-4">
              <div>
                <p className="font-headline text-3xl font-extrabold text-primary">12</p>
                <p className="text-xs font-semibold text-on-surface-variant">Propriétés actives</p>
              </div>
              <div>
                <p className="font-headline text-3xl font-extrabold text-primary">1.2k</p>
                <p className="text-xs font-semibold text-on-surface-variant">Vues ce mois</p>
              </div>
              <div>
                <p className="font-headline text-3xl font-extrabold text-primary">45</p>
                <p className="text-xs font-semibold text-on-surface-variant">Demandes reçues</p>
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 flex h-full w-1/3 items-center justify-center bg-linear-to-l from-secondary/10 to-transparent">
            <span className="inline-flex text-[120px] text-secondary/20" aria-hidden>
              <MaterialIcon name="trending_up" />
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl bg-primary p-8 text-white lg:col-span-4">
          <div>
            <span className="mb-4 inline-flex text-4xl text-secondary-fixed" aria-hidden>
              <MaterialIcon name="stars" />
            </span>
            <h2 className="mb-2 font-headline text-xl font-extrabold">Conseil d&apos;expert</h2>
            <p className="text-sm font-semibold leading-relaxed text-emerald-100/70">
              Les propriétés avec plus de 10 photos professionnelles reçoivent 4× plus de visites.
            </p>
          </div>
          <button
            type="button"
            className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-secondary-fixed transition-transform hover:translate-x-1"
          >
            Optimiser mes annonces
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="arrow_forward" />
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p) => (
          <article
            key={p.id}
            className={[
              "group flex min-h-0 flex-col overflow-hidden rounded-3xl bg-surface-container-lowest transition-transform duration-300 hover:scale-[1.02]",
              p.status === "draft" ? "border-2 border-dashed border-outline-variant" : "",
              p.status === "sold" ? "opacity-75" : "",
            ].join(" ")}
          >
            {p.status === "draft" ? (
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-surface-container-high">
                <span className="inline-flex text-6xl text-outline" aria-hidden>
                  <MaterialIcon name="add_a_photo" />
                </span>
                <div className="absolute left-4 top-4">
                  <span
                    className={[
                      "rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-tighter",
                      badgeClasses("draft"),
                    ].join(" ")}
                  >
                    {badgeLabel("draft")}
                  </span>
                </div>
              </div>
            ) : (
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={p.imageSrc}
                  alt={p.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={[
                    "object-cover transition-transform duration-500 group-hover:scale-110",
                    "imageClassName" in p && p.imageClassName ? p.imageClassName : "",
                  ].join(" ")}
                />
                {p.status !== "sold" ? (
                  <div className="absolute left-4 top-4">
                    <span
                      className={[
                        "rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-tighter",
                        badgeClasses(p.status),
                      ].join(" ")}
                    >
                      {badgeLabel(p.status)}
                    </span>
                  </div>
                ) : null}
                {p.status === "sold" ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/40">
                    <span className="-rotate-12 border-2 border-white px-6 py-2 font-headline text-xl font-extrabold uppercase tracking-[0.2em] text-white">
                      Vendu
                    </span>
                  </div>
                ) : null}
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-2 flex justify-between gap-2">
                <h3
                  className={[
                    "font-headline text-xl font-extrabold text-primary transition-colors group-hover:text-secondary",
                    p.status === "draft" ? "italic" : "",
                  ].join(" ")}
                >
                  {p.title}
                </h3>
                <p className="shrink-0 font-headline text-lg font-extrabold text-primary">
                  {p.price}
                </p>
              </div>
              <p className="mb-6 flex items-center gap-1 text-sm font-semibold text-on-surface-variant">
                <span className="inline-flex" aria-hidden>
                  <MaterialIcon name="location_on" />
                </span>
                {p.location}
              </p>

              {p.status === "published" ? (
                <>
                  <div className="mb-6 grid grid-cols-2 gap-4 border-y border-surface-container py-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex text-secondary" aria-hidden>
                        <MaterialIcon name="visibility" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-primary">842</p>
                        <p className="text-[10px] font-extrabold uppercase text-on-surface-variant">
                          Vues
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex text-secondary" aria-hidden>
                        <MaterialIcon name="chat" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-primary">24</p>
                        <p className="text-[10px] font-extrabold uppercase text-on-surface-variant">
                          Demandes
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto flex gap-3">
                    <Link
                      href="/owner/submit-property/details"
                      className="grow rounded-full bg-primary py-2 text-center text-xs font-extrabold text-white transition-colors hover:bg-primary-container"
                    >
                      Modifier l&apos;annonce
                    </Link>
                    <Link
                      href="/"
                      className="rounded-full border border-outline-variant p-2 text-primary transition-colors hover:bg-surface-container"
                      aria-label="Voir sur le site public"
                    >
                      <span className="inline-flex" aria-hidden>
                        <MaterialIcon name="open_in_new" />
                      </span>
                    </Link>
                  </div>
                </>
              ) : null}

              {p.status === "needs_changes" ? (
                <>
                  <div className="mb-6 flex gap-3 rounded-xl bg-error-container/20 p-4">
                    <span className="inline-flex shrink-0 text-error" aria-hidden>
                      <MaterialIcon name="info" />
                    </span>
                    <p className="text-xs font-semibold leading-tight text-on-error-container">
                      {NEEDS_CHANGES_NOTE}
                    </p>
                  </div>
                  <div className="mt-auto flex gap-3">
                    <button
                      type="button"
                      className="grow rounded-full bg-primary py-2 text-xs font-extrabold text-white transition-colors hover:bg-primary-container"
                    >
                      Voir les retours
                    </button>
                    <Link
                      href="/owner/submit-property/media"
                      className="grow rounded-full border border-primary py-2 text-center text-xs font-extrabold text-primary transition-colors hover:bg-surface-container"
                    >
                      Modifier
                    </Link>
                  </div>
                </>
              ) : null}

              {p.status === "draft" ? (
                <>
                  <div className="mb-6 rounded-xl bg-surface-container p-6 text-center">
                    <p className="mb-2 text-xs font-extrabold text-on-surface-variant">
                      {p.progressPct}% complété
                    </p>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full bg-secondary transition-all"
                        style={{ width: `${p.progressPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-auto">
                    <Link
                      href="/owner/submit-property/basic-info"
                      className="block w-full rounded-full bg-secondary-container py-2 text-center text-xs font-extrabold text-on-secondary-container transition-opacity hover:opacity-90"
                    >
                      Continuer le dépôt
                    </Link>
                  </div>
                </>
              ) : null}

              {p.status === "under_review" ? (
                <>
                  <div className="flex items-center gap-3 py-4 text-on-surface-variant">
                    <span className="inline-flex animate-pulse text-secondary" aria-hidden>
                      <MaterialIcon name="hourglass_bottom" />
                    </span>
                    <p className="text-xs font-semibold">
                      Révision finale en cours par notre équipe de curateurs.
                    </p>
                  </div>
                  <div className="mt-auto flex gap-3">
                    <button
                      type="button"
                      disabled
                      className="grow cursor-not-allowed rounded-full bg-surface-container-high py-2 text-xs font-extrabold text-on-surface-variant"
                    >
                      Actions suspendues
                    </button>
                  </div>
                </>
              ) : null}

              {p.status === "sold" ? (
                <div className="mt-auto flex items-center justify-between gap-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">
                    Transaction complétée le 12/05/23
                  </p>
                  <button
                    type="button"
                    className="shrink-0 text-xs font-extrabold text-primary hover:text-secondary"
                  >
                    Archives
                  </button>
                </div>
              ) : null}
            </div>
          </article>
        ))}

        <Link
          href="/owner/submit-property/basic-info"
          className="group flex min-h-[450px] flex-col items-center justify-center rounded-3xl border-4 border-dashed border-surface-container bg-surface/50 p-12 text-center transition-colors hover:border-secondary"
        >
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-surface-container-high transition-colors group-hover:bg-secondary-container">
            <span className="inline-flex text-4xl text-on-surface-variant transition-colors group-hover:text-on-secondary-container" aria-hidden>
              <MaterialIcon name="add_home" />
            </span>
          </div>
          <h3 className="mb-2 font-headline text-xl font-extrabold text-primary">
            Ajouter une propriété
          </h3>
          <p className="max-w-[200px] text-sm font-semibold text-on-surface-variant">
            Commencez à lister votre nouvelle propriété de luxe dès aujourd&apos;hui.
          </p>
        </Link>
      </div>
    </div>
  );
}
