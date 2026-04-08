import type { Metadata } from "next";
import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { SubmitPropertyStepper } from "@/components/dar-co/owner/submit-property-steps";

export const metadata: Metadata = {
  title: "Déposer un bien — Amenities",
  description: "Étape 3/5 : sélection des équipements et commodités de votre bien.",
  robots: { index: false, follow: false },
};

type Amenity = {
  id: string;
  label: string;
  icon: string;
  defaultChecked?: boolean;
};

function CategoryHeader({ label }: { label: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-secondary">
        {label}
      </span>
      <div className="h-px flex-1 bg-outline-variant/30" />
    </div>
  );
}

function AmenityCard({ amenity }: { amenity: Amenity }) {
  return (
    <label className="group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border border-transparent bg-surface-container-low p-6 transition-all duration-300 active:scale-95 hover:bg-surface-container-high has-checked:border-primary/20 has-checked:bg-primary-container/10">
      <input
        className="peer sr-only"
        type="checkbox"
        defaultChecked={Boolean(amenity.defaultChecked)}
      />
      <span
        className="mb-3 inline-flex text-3xl text-primary transition-transform peer-checked:scale-110"
        aria-hidden
      >
        <MaterialIcon name={amenity.icon} />
      </span>
      <span className="text-center text-sm font-semibold text-on-surface transition-colors group-hover:text-primary">
        {amenity.label}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 text-primary opacity-0 transition-opacity peer-checked:opacity-100">
        <MaterialIcon name="check_circle" />
      </span>
    </label>
  );
}

export default function OwnerSubmitPropertyAmenitiesPage() {
  const categories: Array<{ label: string; items: Amenity[] }> = [
    {
      label: "Outdoor",
      items: [
        { id: "pool", label: "Pool", icon: "pool", defaultChecked: true },
        { id: "balcony", label: "Balcony", icon: "balcony" },
        { id: "terrace", label: "Terrace", icon: "deck" },
        { id: "garden", label: "Garden", icon: "park" },
      ],
    },
    {
      label: "Indoor",
      items: [
        { id: "ac", label: "Air Conditioning", icon: "ac_unit" },
        { id: "elevator", label: "Elevator", icon: "elevator" },
        { id: "security", label: "Security", icon: "security" },
        { id: "fireplace", label: "Fireplace", icon: "fireplace" },
      ],
    },
    {
      label: "View",
      items: [
        { id: "sea_view", label: "Sea View", icon: "waves", defaultChecked: true },
        { id: "mountain_view", label: "Mountain View", icon: "landscape" },
        { id: "city_view", label: "City View", icon: "apartment" },
        { id: "sunset", label: "Sunset Point", icon: "wb_sunny" },
      ],
    },
    {
      label: "Nearby",
      items: [
        { id: "retail", label: "Retail Hubs", icon: "shopping_bag" },
        { id: "schools", label: "Top Schools", icon: "school" },
        { id: "dining", label: "Dining Quarter", icon: "restaurant" },
        { id: "healthcare", label: "Healthcare", icon: "local_hospital" },
      ],
    },
  ];

  return (
    <div className="sp-enter space-y-8">
      <SubmitPropertyStepper current="amenities" />

      <div className="rounded-4xl border border-black/10 bg-white/55 p-6 backdrop-blur supports-backdrop-filter:bg-white/50 sm:p-8">
        <h1 className="font-headline text-2xl font-extrabold tracking-tight text-primary">
          Amenities
        </h1>
        <p className="mt-2 text-sm font-semibold text-on-surface-variant">
          Choose the features that best describe your property. This helps Dar &amp; Co match your
          listing to qualified buyers.
        </p>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => (
          <section key={cat.label}>
            <CategoryHeader label={cat.label} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {cat.items.map((a) => (
                <AmenityCard key={a.id} amenity={a} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-surface-container-highest pt-8 sm:flex-row sm:items-center">
        <Link
          href="/owner/submit-property/details"
          className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-primary transition-colors hover:bg-surface-container"
        >
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="arrow_back" />
          </span>
          Précédent
        </Link>

        <Link
          href="/owner/submit-property/media"
          className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-extrabold text-on-primary shadow-xl transition-transform hover:scale-105"
        >
          Next: Media Assets
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="arrow_forward" />
          </span>
        </Link>
      </div>
    </div>
  );
}

