import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { SubmitPropertyStepper } from "@/components/dar-co/owner/submit-property-steps";

export const metadata: Metadata = {
  title: "Déposer un bien — Media Assets",
  description:
    "Ajoutez les photos et vidéos de votre bien. Des médias de qualité augmentent les demandes et accélèrent la mise en relation.",
  robots: { index: false, follow: false },
};

export default function OwnerSubmitPropertyMediaPage() {
  return (
    <div className="sp-enter space-y-8">
      <SubmitPropertyStepper current="media" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Upload + gallery */}
        <div className="space-y-10 lg:col-span-8">
          <section className="group relative">
            <div className="absolute -inset-1 rounded-4xl bg-linear-to-r from-primary/10 to-secondary/10 blur opacity-25 transition duration-1000 group-hover:opacity-50" />
            <div className="relative flex flex-col items-center justify-center rounded-4xl border-2 border-dashed border-outline-variant/50 bg-surface-container-low p-12 text-center backdrop-blur-sm transition-all duration-500 hover:border-primary/40 group-hover:bg-white/50">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-container/10">
                <span className="inline-flex text-primary" aria-hidden>
                  <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                </span>
              </div>
              <h1 className="mb-2 font-headline text-2xl font-extrabold tracking-tight text-primary">
                Capture the Soul of your Riad
              </h1>
              <p className="mb-8 max-w-md text-sm font-semibold text-on-surface-variant">
                Drag and drop high-resolution photos and videos here, or click to browse your library.
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-extrabold text-on-primary shadow-2xl shadow-primary/30 transition-transform hover:scale-105"
              >
                <span className="inline-flex" aria-hidden>
                  <MaterialIcon name="add_photo_alternate" />
                </span>
                Upload Media
              </button>
              <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.28em] text-on-surface-variant/40">
                Max 50MB per file • JPEG, PNG, MP4
              </p>
            </div>
          </section>

          <section>
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2 className="font-headline text-xl font-extrabold tracking-tight text-primary">
                Uploaded Assets{" "}
                <span className="ml-2 text-sm font-semibold text-on-surface-variant">
                  (6 selected)
                </span>
              </h2>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm font-extrabold text-primary transition-all hover:underline"
              >
                <span className="inline-flex" aria-hidden>
                  <MaterialIcon name="reorder" />
                </span>
                Reorder Gallery
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {/* Cover */}
              <div className="group relative aspect-4/3 overflow-hidden rounded-xl bg-surface-container shadow-sm ring-4 ring-primary transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <Image
                  src="/stitch/owner-submit/media/img-1.jpg"
                  alt="Cover"
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 640px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-on-primary">
                  <span className="inline-flex" aria-hidden>
                    <span className="material-symbols-outlined text-[14px]">star</span>
                  </span>
                  Cover Photo
                </div>
                <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-error"
                    aria-label="Delete"
                  >
                    <MaterialIcon name="delete" />
                  </button>
                </div>
              </div>

              {[
                { src: "/stitch/owner-submit/media/img-2.jpg", alt: "Bedroom" },
                { src: "/stitch/owner-submit/media/img-3.jpg", alt: "Terrace" },
                { src: "/stitch/owner-submit/media/img-4.jpg", alt: "Dining" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="group relative aspect-4/3 overflow-hidden rounded-xl bg-surface-container shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 640px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button
                      type="button"
                      className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-primary transition-colors hover:bg-secondary hover:text-on-secondary"
                    >
                      Set as Cover
                    </button>
                    <button
                      type="button"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-error"
                      aria-label="Delete"
                    >
                      <MaterialIcon name="delete" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Video placeholder */}
              <div className="group relative aspect-4/3 overflow-hidden rounded-xl bg-surface-container shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                  <span className="material-symbols-outlined text-5xl text-primary/40">
                    play_circle
                  </span>
                </div>
                <Image
                  src="/stitch/owner-submit/media/img-5.jpg"
                  alt="Video"
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 640px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute right-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[10px] font-extrabold text-primary backdrop-blur">
                  0:15
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <button
                    type="button"
                    className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-primary transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Edit Clip
                  </button>
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-error"
                    aria-label="Delete"
                  >
                    <MaterialIcon name="delete" />
                  </button>
                </div>
              </div>

              {/* Add more */}
              <button
                type="button"
                className="flex aspect-4/3 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-outline-variant/50 bg-surface-container-low transition-colors hover:bg-surface-container-high"
              >
                <span className="inline-flex text-on-surface-variant/40" aria-hidden>
                  <MaterialIcon name="add_circle" />
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-on-surface-variant/60">
                  Add More
                </span>
              </button>
            </div>
          </section>
        </div>

        {/* Guidelines sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-10 space-y-6">
            <div className="rounded-4xl border border-black/10 bg-surface-container-high p-8 shadow-sm">
              <h3 className="mb-6 flex items-center gap-2 font-headline text-lg font-extrabold text-primary">
                <span className="inline-flex text-secondary" aria-hidden>
                  <MaterialIcon name="auto_awesome" />
                </span>
                Quality Guidelines
              </h3>

              <ul className="space-y-6">
                {[
                  {
                    title: "Landscape Orientation",
                    text: "Ensure photos are shot horizontally (16:9) to fit our editorial gallery format perfectly.",
                  },
                  {
                    title: "High Resolution",
                    text: "Minimum 2400px on the long edge. Sharp, clear images without visible grain or blur.",
                  },
                  {
                    title: "Natural Light",
                    text: "Shoot during daytime with curtains open. Avoid harsh filters and heavy color grading.",
                  },
                  {
                    title: "Tell a Story",
                    text: "Mix wide shots and details: entrance, courtyard, living, bedrooms, terrace, and views.",
                  },
                ].map((g) => (
                  <li key={g.title} className="flex gap-4">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                      <span className="material-symbols-outlined text-[12px] text-emerald-800">
                        check
                      </span>
                    </div>
                    <div>
                      <p className="mb-1 text-sm font-extrabold text-primary">{g.title}</p>
                      <p className="text-xs font-semibold leading-relaxed text-on-surface-variant">
                        {g.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-4xl border border-black/10 bg-white shadow-sm">
              <div className="p-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-on-surface-variant">
                  Example
                </p>
                <p className="mt-1 font-headline text-lg font-extrabold tracking-tight text-primary">
                  Editorial Standard
                </p>
              </div>
              <div className="relative">
                <Image
                  src="/images/luxury-villa-morocco-pool-mountain-view.webp"
                  alt="Photography example"
                  width={900}
                  height={1200}
                  className="aspect-3/4 w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-surface-container-highest pt-8 sm:flex-row sm:items-center">
        <Link
          href="/owner/submit-property/amenities"
          className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-primary transition-colors hover:bg-surface-container"
        >
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="arrow_back" />
          </span>
          Previous Step
        </Link>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            className="rounded-full px-8 py-3 text-sm font-extrabold text-on-surface transition-colors hover:bg-surface-container-highest"
          >
            Save Draft
          </button>
          <Link
            href="/owner/submit-property/review"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-10 py-4 text-sm font-extrabold text-on-primary shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
          >
            Next: Review
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="arrow_forward" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

