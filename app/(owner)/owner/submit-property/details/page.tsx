import type { Metadata } from "next";
import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { SubmitPropertyStepper } from "@/components/dar-co/owner/submit-property-steps";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const metadata: Metadata = {
  title: "Déposer un bien — Details",
  description:
    "Étape 2/5 : détails techniques et description de votre propriété (surfaces, pièces, état, juridique).",
  robots: { index: false, follow: false },
};

const INPUT =
  "h-12 w-full rounded-lg border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface shadow-sm outline-none transition-all placeholder:text-outline/70 focus:border-primary/20 focus:ring-2 focus:ring-primary/15";

const MINI =
  "h-10 w-full rounded-lg border border-black/10 bg-white px-2 text-center text-sm font-extrabold text-on-surface shadow-sm outline-none transition-all placeholder:text-outline/70 focus:border-primary/20 focus:ring-2 focus:ring-primary/15";

function SectionTitle({
  icon,
  title,
}: {
  icon: string;
  title: string;
}) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container">
        <span className="inline-flex text-white" aria-hidden>
          <MaterialIcon name={icon} />
        </span>
      </div>
      <h2 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface">
        {title}
      </h2>
    </div>
  );
}

export default function OwnerSubmitPropertyDetailsPage() {
  return (
    <div className="sp-enter space-y-8">
      <SubmitPropertyStepper current="details" />

      <form className="space-y-12">
        {/* Stitch: Section 1 — Property details (bento grid) */}
        <section>
          <SectionTitle icon="architecture" title="Détails de la propriété" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {/* Surfaces */}
            <div className="flex flex-col justify-between rounded-xl border border-black/10 bg-white p-6 shadow-sm md:col-span-2">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-on-surface-variant">
                Surfaces (m²)
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-sm font-semibold text-on-surface">
                    Surface Habitable
                  </p>
                  <input className={INPUT} placeholder="0" type="number" />
                </div>
                <div>
                  <p className="mb-1 text-sm font-semibold text-on-surface">
                    Surface Terrain
                  </p>
                  <input className={INPUT} placeholder="0" type="number" />
                </div>
              </div>
            </div>

            {/* Composition */}
            <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm md:col-span-2">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-on-surface-variant">
                Composition
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="space-y-1">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="bed" />
                  </span>
                  <input className={MINI} placeholder="Ch." type="number" />
                </div>
                <div className="space-y-1">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="bathtub" />
                  </span>
                  <input className={MINI} placeholder="SDB" type="number" />
                </div>
                <div className="space-y-1">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="chair" />
                  </span>
                  <input className={MINI} placeholder="Sal." type="number" />
                </div>
                <div className="space-y-1">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="cooking" />
                  </span>
                  <input className={MINI} placeholder="Cuis." type="number" />
                </div>
              </div>
            </div>

            {/* Technique */}
            <div className="space-y-4 rounded-xl border border-black/10 bg-white p-6 shadow-sm md:col-span-1">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-on-surface-variant">
                Technique
              </p>
              <div>
                <p className="mb-1 text-sm font-semibold text-on-surface">Étage</p>
                <input className={INPUT} placeholder="RDC, 1er..." type="text" />
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-on-surface">Parking</p>
                <input className={INPUT} placeholder="Places" type="number" />
              </div>
            </div>

            {/* Etat & meubles */}
            <div className="space-y-4 rounded-xl border border-black/10 bg-white p-6 shadow-sm md:col-span-1">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-on-surface-variant">
                État &amp; Meubles
              </p>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-on-surface">Meublé</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-white"
                  >
                    Oui
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-surface-container-highest px-3 py-1 text-xs font-extrabold text-on-surface"
                  >
                    Non
                  </button>
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-on-surface">Condition</p>
                <Select defaultValue="Excellent">
                  <SelectTrigger className="h-12 rounded-lg px-4 shadow-sm">
                    <SelectValue placeholder="Choisir" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Neuf">Neuf</SelectItem>
                    <SelectItem value="Excellent">Excellent</SelectItem>
                    <SelectItem value="Bon état">Bon état</SelectItem>
                    <SelectItem value="À rénover">À rénover</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Juridique */}
            <div className="space-y-4 rounded-xl border border-black/10 bg-white p-6 shadow-sm md:col-span-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-on-surface-variant">
                Juridique &amp; Construction
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-sm font-semibold text-on-surface">Statut Titre</p>
                  <Select defaultValue="Melk (Titré)">
                    <SelectTrigger className="h-12 rounded-lg px-4 shadow-sm">
                      <SelectValue placeholder="Choisir" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Melk (Titré)">Melk (Titré)</SelectItem>
                      <SelectItem value="VNA (Attestation)">VNA (Attestation)</SelectItem>
                      <SelectItem value="Réquisition">Réquisition</SelectItem>
                      <SelectItem value="Autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <p className="mb-1 text-sm font-semibold text-on-surface">Année Construction</p>
                  <input className={INPUT} placeholder="Ex: 2022" type="number" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stitch: Section 3 — Description */}
        <section>
          <SectionTitle icon="description" title="Description" />

          <div className="max-w-4xl space-y-6">
            <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm">
              <p className="mb-2 text-sm font-extrabold text-on-surface">
                Résumé court (Slogan publicitaire)
              </p>
              <input
                className="h-14 w-full rounded-xl border border-black/10 bg-surface-container-low px-6 text-sm font-semibold text-on-surface outline-none transition-all focus:border-primary/20 focus:ring-2 focus:ring-primary/15"
                placeholder="Ex: Magnifique villa moderne avec vue sur l'Atlas"
                type="text"
              />
            </div>

            <div className="overflow-hidden rounded-xl border border-black/10 bg-surface-container-low shadow-sm">
              <div className="flex items-center gap-4 border-b border-black/5 bg-surface-container-high px-6 py-3">
                {[
                  "format_bold",
                  "format_italic",
                  "format_list_bulleted",
                  "link",
                ].map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    className="text-on-surface-variant transition-colors hover:text-primary"
                    aria-label={icon}
                  >
                    <MaterialIcon name={icon} />
                  </button>
                ))}
              </div>
              <textarea
                className="w-full resize-none border-none bg-transparent px-6 py-4 text-sm font-semibold text-on-surface outline-none focus:ring-0"
                placeholder="Racontez l'histoire de votre propriété..."
                rows={8}
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-surface-container-highest pt-8 sm:flex-row sm:items-center">
          <Link
            href="/owner/submit-property/basic-info"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-primary transition-colors hover:bg-surface-container"
          >
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="arrow_back" />
            </span>
            Précédent
          </Link>

          <Link
            href="/owner/submit-property/amenities"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-extrabold text-on-primary shadow-xl transition-transform hover:scale-105"
          >
            Next: Amenities
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="arrow_forward" />
            </span>
          </Link>
        </div>
      </form>
    </div>
  );
}

