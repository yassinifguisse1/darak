import type { Metadata } from "next";
import Image from "next/image";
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
  title: "Déposer un bien — Basic Info",
  description:
    "Étape 1/5 : informations de base pour publier votre bien (titre, type, prix, localisation).",
  robots: { index: false, follow: false },
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-2 block text-sm font-semibold text-primary">{children}</label>
  );
}

const INPUT =
  "h-14 w-full rounded-xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none transition-all placeholder:text-outline/70 shadow-sm focus:border-primary/20 focus:ring-2 focus:ring-primary/15";

export default function OwnerSubmitPropertyBasicInfoPage() {
  return (
    <div className="space-y-8">
      {/* Stitch: Stepper */}
      <SubmitPropertyStepper current="basic-info" />

      {/* Stitch: Asymmetric layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left */}
        <div className="space-y-12 lg:col-span-7">
          <section className="rounded-xl border border-black/10 bg-white p-8 shadow-sm">
            <h2 className="mb-8 font-headline text-2xl font-extrabold tracking-tight text-primary">
              Core Information
            </h2>

            <div className="space-y-6">
              <div>
                <FieldLabel>Property Title</FieldLabel>
                <input
                  className={INPUT}
                  placeholder="e.g. Modern Villa with Infinity Pool"
                  type="text"
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>Listing Type</FieldLabel>
                  <Select defaultValue="Sale">
                    <SelectTrigger>
                      <SelectValue placeholder="Select listing type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sale">Sale</SelectItem>
                      <SelectItem value="Rent">Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <FieldLabel>Property Type</FieldLabel>
                  <Select defaultValue="Villa">
                    <SelectTrigger>
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Riad">Riad</SelectItem>
                      <SelectItem value="Apartment">Apartment</SelectItem>
                      <SelectItem value="Penthouse">Penthouse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <FieldLabel>Price</FieldLabel>
                  <input className={INPUT} placeholder="Enter amount" type="number" />
                </div>
                <div>
                  <FieldLabel>Currency</FieldLabel>
                  <Select defaultValue="MAD">
                    <SelectTrigger>
                      <SelectValue placeholder="Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MAD">MAD</SelectItem>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-black/10 bg-surface-container-highest/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-semibold text-primary">
                  Is the price negotiable?
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-full bg-primary px-6 py-2 text-sm font-extrabold text-on-primary"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-surface-container-high px-6 py-2 text-sm font-extrabold text-on-surface-variant"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-black/10 bg-white p-8 shadow-sm">
            <h2 className="mb-8 font-headline text-2xl font-extrabold tracking-tight text-primary">
              Location Details
            </h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>City</FieldLabel>
                  <Select defaultValue="Marrakech">
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Marrakech">Marrakech</SelectItem>
                      <SelectItem value="Casablanca">Casablanca</SelectItem>
                      <SelectItem value="Agadir">Agadir</SelectItem>
                      <SelectItem value="Tangier">Tangier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <FieldLabel>Neighborhood</FieldLabel>
                  <input className={INPUT} placeholder="e.g. Hivernage" type="text" />
                </div>
              </div>

              <div>
                <FieldLabel>Exact Address</FieldLabel>
                <input className={INPUT} placeholder="Street name and number" type="text" />
              </div>

              <label className="flex items-center gap-3">
                <input
                  className="h-5 w-5 rounded bg-surface-container-highest text-primary focus:ring-primary"
                  type="checkbox"
                />
                <span className="text-sm font-semibold text-primary/80">
                  Hide exact address from public listings
                </span>
              </label>
            </div>
          </section>
        </div>

        {/* Right */}
        <div className="space-y-8 lg:col-span-5">
          <div className="flex h-[400px] flex-col overflow-hidden rounded-xl border border-black/10 bg-surface-container-low shadow-sm">
            <div className="border-b border-surface-container-highest bg-white/80 p-4 backdrop-blur-sm">
              <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-primary">
                Pin Location
              </p>
            </div>
            <div className="group relative flex-1">
              <Image
                src="/stitch/owner-submit/basic-info/img-2.jpg"
                alt="Map location for property"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-primary/10 transition-colors duration-500 group-hover:bg-transparent" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="text-secondary drop-shadow-lg">
                  <span className="material-symbols-outlined text-5xl">location_on</span>
                </span>
              </div>
            </div>
          </div>

          <div className="relative pt-12">
            <div className="absolute right-0 top-0 -z-10 h-32 w-32 rounded-full bg-secondary-container/20 blur-3xl" />
            <div className="rounded-xl bg-primary p-8 text-on-primary">
              <h3 className="font-headline text-xl font-extrabold">Listing Tip</h3>
              <p className="mt-4 text-sm font-semibold leading-relaxed text-on-primary/80">
                High-end listings with precise locations receive 45% more qualified inquiries.
                Ensure your pin is exactly over the main entrance.
              </p>
            </div>

            <div className="relative -mt-12 ml-auto w-3/4 overflow-hidden rounded-xl border-4 border-surface-container-lowest shadow-2xl">
              <Image
                src="/stitch/owner-submit/basic-info/img-3.jpg"
                alt="Luxury Moroccan Decor"
                width={900}
                height={650}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky footer actions (inside scroll area) */}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-surface-container-highest pt-8 sm:flex-row sm:items-center">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-primary transition-colors hover:bg-surface-container-high"
        >
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="save" />
          </span>
          Save Draft
        </button>

        <Link
          href="/owner/submit-property/details"
          className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-extrabold text-on-primary shadow-xl transition-transform hover:scale-105"
        >
          Next: Property Details
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="arrow_forward" />
          </span>
        </Link>
      </div>
    </div>
  );
}

