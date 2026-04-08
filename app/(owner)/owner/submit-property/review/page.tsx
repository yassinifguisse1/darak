import type { Metadata } from "next";
import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import Image from "next/image";
import { SubmitPropertyStepper } from "@/components/dar-co/owner/submit-property-steps";

export const metadata: Metadata = {
  title: "Déposer un bien — Final Review",
  description:
    "Vérifiez le résumé de votre annonce avant soumission. Ajustez les médias et les informations clés pour une publication premium.",
  robots: { index: false, follow: false },
};

export default function OwnerSubmitPropertyReviewPage() {
  return (
    <div className="sp-enter space-y-8">
      <SubmitPropertyStepper current="review" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Summary */}
        <div className="space-y-8 lg:col-span-2">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Step 01 */}
            <section className="rounded-xl border border-black/10 bg-surface-container-low p-6 shadow-sm transition-transform duration-300 hover:scale-[1.02]">
              <div className="mb-4 flex items-start justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-primary">
                  Step 01
                </span>
                <Link
                  href="/owner/submit-property/basic-info"
                  className="text-xs font-extrabold text-primary hover:underline"
                >
                  Edit
                </Link>
              </div>
              <h2 className="mb-3 font-headline text-lg font-extrabold text-primary">Basic Info</h2>
              <div className="space-y-2 text-sm font-semibold text-on-surface-variant">
                <p>
                  <span className="font-extrabold text-on-surface">Title:</span> Villa Jasmine Oasis
                </p>
                <p>
                  <span className="font-extrabold text-on-surface">Type:</span> Luxury Riad
                </p>
                <p>
                  <span className="font-extrabold text-on-surface">Location:</span> Medina, Marrakech
                </p>
              </div>
            </section>

            {/* Step 02 */}
            <section className="rounded-xl border border-black/10 bg-surface-container-low p-6 shadow-sm transition-transform duration-300 hover:scale-[1.02]">
              <div className="mb-4 flex items-start justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-primary">
                  Step 02
                </span>
                <Link
                  href="/owner/submit-property/details"
                  className="text-xs font-extrabold text-primary hover:underline"
                >
                  Edit
                </Link>
              </div>
              <h2 className="mb-3 font-headline text-lg font-extrabold text-primary">Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="square_foot" />
                  </span>
                  <span className="text-xs font-extrabold text-on-surface">850 m²</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="bed" />
                  </span>
                  <span className="text-xs font-extrabold text-on-surface">6 Bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex text-secondary" aria-hidden>
                    <MaterialIcon name="bathtub" />
                  </span>
                  <span className="text-xs font-extrabold text-on-surface">5 Bathrooms</span>
                </div>
              </div>
            </section>

            {/* Step 03 */}
            <section className="rounded-xl border border-black/10 bg-surface-container-low p-6 shadow-sm transition-transform duration-300 hover:scale-[1.01] md:col-span-2">
              <div className="mb-4 flex items-start justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-primary">
                  Step 03
                </span>
                <Link
                  href="/owner/submit-property/amenities"
                  className="text-xs font-extrabold text-primary hover:underline"
                >
                  Edit
                </Link>
              </div>
              <h2 className="mb-3 font-headline text-lg font-extrabold text-primary">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {[
                  "Private Courtyard",
                  "Rooftop Pool",
                  "Traditional Hammam",
                  "Smart Home Integration",
                  "24/7 Security",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-outline-variant/10 bg-white px-3 py-1.5 text-xs font-extrabold text-primary shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Step 04 */}
            <section className="overflow-hidden rounded-xl border border-black/10 bg-surface-container-low p-6 shadow-sm transition-transform duration-300 hover:scale-[1.01] md:col-span-2">
              <div className="mb-4 flex items-start justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-primary">
                  Step 04
                </span>
                <Link
                  href="/owner/submit-property/media"
                  className="text-xs font-extrabold text-primary hover:underline"
                >
                  Edit
                </Link>
              </div>
              <h2 className="mb-4 font-headline text-lg font-extrabold text-primary">
                Media Portfolio
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {[
                  "/stitch/owner-submit/review/img-1.jpg",
                  "/stitch/owner-submit/review/img-2.jpg",
                  "/stitch/owner-submit/review/img-3.jpg",
                ].map((src) => (
                  <div key={src} className="group relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={src}
                      alt="Property thumbnail"
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                ))}
                <div className="flex aspect-square flex-col items-center justify-center rounded-lg border-2 border-dashed border-outline-variant/30 bg-surface-container-highest text-primary/40">
                  <span className="text-xl font-extrabold">+12</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em]">
                    More
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* Legal declaration */}
          <section className="space-y-6 pt-2">
            <h2 className="font-headline text-xl font-extrabold text-primary">Legal Declaration</h2>
            <div className="space-y-4">
              {[
                {
                  title: "Ownership Confirmation",
                  text: "I certify that I am the legal owner or authorized representative of this property and hold the rights to list it for sale.",
                },
                {
                  title: "Accuracy of Data",
                  text: "I confirm that all provided architectural details, pricing, and media are accurate reflections of the property's current state.",
                },
                {
                  title: "Acceptance of Brokerage Terms",
                  text: "I agree to the Majorelle Estate premium brokerage commission structure and marketplace hosting agreements.",
                },
              ].map((x) => (
                <label
                  key={x.title}
                  className="group flex cursor-pointer items-start gap-4 rounded-xl p-4 transition-colors hover:bg-surface-container-low"
                >
                  <div className="pt-1">
                    <input
                      type="checkbox"
                      className="h-5 w-5 rounded border-outline-variant text-primary transition-all focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-extrabold text-on-surface">{x.title}</p>
                    <p className="text-xs font-semibold leading-relaxed text-on-surface-variant">
                      {x.text}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky sidebar actions */}
        <aside className="lg:col-span-1">
          <div className="sticky top-12 space-y-6">
            <div className="relative overflow-hidden rounded-xl bg-primary p-8 text-on-primary shadow-2xl">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-container opacity-50 blur-3xl" />
              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                    <span className="inline-flex text-white" aria-hidden>
                      <MaterialIcon name="verified" />
                    </span>
                  </div>
                  <span className="text-sm font-extrabold tracking-tight">
                    Ready for Submission
                  </span>
                </div>

                <p className="mb-4 font-headline text-2xl font-extrabold leading-tight">
                  Final Step to Marketplace Presence
                </p>

                <div className="mb-8 rounded-lg bg-white/10 p-4 backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex text-secondary-container" aria-hidden>
                      <MaterialIcon name="info" />
                    </span>
                    <p className="text-xs font-semibold leading-relaxed text-white/80">
                      Listing will enter manual curation/moderation queue (24-48h review). You will be
                      notified via email.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="mb-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary-container py-4 text-base font-extrabold text-on-secondary-container shadow-lg transition-all duration-300 hover:scale-[1.03] active:scale-95"
                >
                  Submit for Approval
                  <span className="inline-flex" aria-hidden>
                    <MaterialIcon name="send" />
                  </span>
                </button>

                <button
                  type="button"
                  className="w-full rounded-full border border-white/30 bg-transparent py-3 text-sm font-extrabold text-white transition-colors hover:bg-white/10"
                >
                  Save Draft
                </button>
              </div>
            </div>

            <Link
              href="/owner/submit-property/media"
              className="flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-extrabold text-primary transition-colors hover:bg-surface-container-low"
            >
              <span className="inline-flex" aria-hidden>
                <MaterialIcon name="arrow_back" />
              </span>
              Previous Step
            </Link>

            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="mb-4 px-2 text-[10px] font-extrabold uppercase tracking-[0.28em] text-on-surface-variant">
                Listing Preview Card
              </p>
              <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="relative h-32 bg-surface-container-highest">
                  <Image
                    src="/stitch/owner-submit/review/img-4.jpg"
                    alt="Preview"
                    fill
                    sizes="320px"
                    className="object-cover opacity-80"
                  />
                  <div className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-extrabold text-primary backdrop-blur-md">
                    PREVIEW
                  </div>
                </div>
                <div className="p-3">
                  <p className="font-headline text-sm font-extrabold text-primary">
                    Villa Jasmine Oasis
                  </p>
                  <p className="text-[10px] font-semibold text-on-surface-variant">
                    Medina, Marrakech
                  </p>
                  <div className="mt-2 flex items-center justify-between border-t border-outline-variant/20 pt-2">
                    <span className="text-xs font-extrabold text-secondary">€2,450,000</span>
                    <span className="inline-flex text-primary/40" aria-hidden>
                      <MaterialIcon name="favorite" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

