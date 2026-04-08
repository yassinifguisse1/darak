import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MaterialIcon } from "@/components/dar-co/material-icon";

export const metadata: Metadata = {
  title: "Vue d’ensemble",
  description:
    "Vue d’ensemble propriétaire : portefeuille, annonces récentes, performance marché et actions rapides.",
  robots: { index: false, follow: false },
};

function SnapshotCard({
  label,
  value,
  icon,
  highlight,
}: {
  label: string;
  value: string;
  icon: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={[
        "group flex h-40 flex-col justify-between rounded-4xl border border-black/10 p-6 transition-all duration-300",
        highlight
          ? "bg-primary text-on-primary shadow-[0_18px_45px_-35px_rgba(0,51,49,0.65)]"
          : "bg-surface-container-lowest hover:bg-primary hover:border-primary/20",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={[
            "text-sm font-semibold transition-colors ",
            highlight ? "text-white/80" : "text-on-surface-variant group-hover:text-white",
          ].join(" ")}
        >
          {label}
        </span>
        <span
          className={[
            "inline-flex text-primary transition-colors",
            highlight ? "text-white" : "group-hover:text-white",
          ].join(" ")}
          aria-hidden
        >
          <MaterialIcon name={icon} />
        </span>
      </div>
      <span
        className={[
          "font-headline text-4xl font-extrabold transition-colors",
          highlight ? "text-white" : "text-primary group-hover:text-white",
        ].join(" ")}
      >
        {value}
      </span>
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h3 className="font-headline text-2xl font-extrabold tracking-tight text-primary">
        {title}
      </h3>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export default function OwnerDashboardOverviewPage() {
  return (
    <div className="space-y-10">
      {/* Stitch: header section */}
      <div className="rounded-4xl border border-black/10 bg-white/60 p-6 backdrop-blur supports-backdrop-filter:bg-white/55 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary">
            Bonjour, Marc-Antoine
          </h1>
          <p className="mt-2 text-lg font-semibold text-on-surface-variant">
            Votre portefeuille représente{" "}
            <span className="font-extrabold text-secondary">MAD 42.5M</span> en patrimoine
            architectural.
          </p>
        </div>
        <Link
          href="/owner/submit-property/basic-info"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-extrabold text-on-primary shadow-xl shadow-primary/10 transition-transform hover:scale-[1.02]"
        >
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="upload_file" />
          </span>
          Soumettre un nouveau bien
        </Link>
        </div>
      </div>

      {/* Stitch: snapshot cards */}
      <div className="rounded-4xl border border-black/10 bg-white/55 p-6 backdrop-blur supports-backdrop-filter:bg-white/50 sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <SnapshotCard label="Total Assets" value="12" icon="account_balance_wallet" />
        <SnapshotCard label="Under Review" value="02" icon="pending_actions" />
        <SnapshotCard label="Published" value="09" icon="check_circle" />
        <SnapshotCard label="Sold" value="01" icon="sell" highlight />
      </div>
      </div>

      {/* Stitch: main grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <section className="space-y-6 lg:col-span-2">
          <SectionHeader
            title="Recent Listings"
            action={
              <Link
                href="/owner/properties"
                className="text-sm font-extrabold text-secondary transition-all hover:underline underline-offset-4"
              >
                View All Properties
              </Link>
            }
          />

          <div className="space-y-4">
            {[
              {
                title: "Riad Al Madina",
                location: "Medina, Marrakesh",
                status: "Awaiting Review",
                statusClass: "bg-secondary-container text-on-secondary-container",
                img: "/stitch/owner-dashboard/img-2.jpg",
                meta: [
                  { icon: "bed", text: "6 Beds" },
                  { icon: "straighten", text: "450 m²" },
                  { icon: "schedule", text: "Submitted 2d ago" },
                ],
              },
              {
                title: "Villa Palmier Moderniste",
                location: "Palmerie, Marrakesh",
                status: "Active",
                statusClass: "bg-primary-fixed text-on-primary-fixed",
                img: "/stitch/owner-dashboard/img-3.jpg",
                meta: [
                  { icon: "visibility", text: "1,204 views" },
                  { icon: "mail", text: "12 inquiries" },
                  { icon: "calendar_today", text: "Listed 12d ago" },
                ],
              },
              {
                title: "Kasbah Atlas View",
                location: "Ourika Valley",
                status: "Action Needed",
                statusClass: "bg-error-container text-on-error-container",
                img: "/stitch/owner-dashboard/img-4.jpg",
                alert: "Missing high-resolution terrace photography.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="flex items-center gap-6 rounded-3xl border border-black/10 bg-surface-container-lowest p-5 transition-colors duration-500 hover:bg-surface-container"
              >
                <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate font-headline text-lg font-extrabold text-primary">
                        {p.title}
                      </p>
                      <p className="truncate text-sm font-semibold text-on-surface-variant">
                        {p.location}
                      </p>
                    </div>
                    <span
                      className={[
                        "shrink-0 rounded-full px-4 py-1.5 text-xs font-extrabold",
                        p.statusClass,
                      ].join(" ")}
                    >
                      {p.status}
                    </span>
                  </div>

                  {"alert" in p && p.alert ? (
                    <p className="mt-1 flex items-center gap-1 text-xs font-extrabold text-error">
                      <span className="inline-flex" aria-hidden>
                        <MaterialIcon name="error_outline" />
                      </span>
                      {p.alert}
                    </p>
                  ) : null}

                  {"meta" in p && p.meta ? (
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-on-surface-variant">
                      {p.meta.map((m) => (
                        <span key={m.text} className="flex items-center gap-1">
                          <span className="inline-flex text-[16px]" aria-hidden>
                            <MaterialIcon name={m.icon} />
                          </span>
                          {m.text}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <h3 className="font-headline text-2xl font-extrabold tracking-tight text-primary">
            Market Performance
          </h3>

          <div className="relative overflow-hidden rounded-4xl bg-primary-container p-8 text-on-primary-fixed">
            <div className="relative z-10">
              <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-primary-fixed/60">
                Global Views
              </p>
              <p className="mt-2 font-headline text-5xl font-extrabold text-white">24.8k</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-extrabold text-emerald-300">
                <span className="inline-flex" aria-hidden>
                  <MaterialIcon name="trending_up" />
                </span>
                14% increase vs last month
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-emerald-800 opacity-50 blur-3xl" />
          </div>

          <div className="space-y-6 rounded-4xl border border-black/10 bg-white p-8 shadow-sm">
            <p className="border-b border-surface-container pb-4 font-headline text-lg font-extrabold text-primary">
              Inquiries Breakdown
            </p>

            {[
              { label: "European Market", value: 62, color: "bg-primary" },
              { label: "Local Buyers", value: 28, color: "bg-secondary" },
              { label: "Other", value: 10, color: "bg-outline-variant" },
            ].map((row) => (
              <div key={row.label} className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-on-surface">{row.label}</span>
                  <span className="font-extrabold">{row.value}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
                  <div className={`h-full ${row.color}`} style={{ width: `${row.value}%` }} />
                </div>
              </div>
            ))}

            <button
              type="button"
              className="w-full rounded-full border-2 border-primary py-4 text-sm font-extrabold text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              Download Analytics PDF
            </button>
          </div>

          <div className="flex items-start gap-4 rounded-4xl bg-tertiary-fixed p-6">
            <div className="rounded-xl bg-white p-2 text-tertiary">
              <MaterialIcon name="tips_and_updates" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-on-tertiary-fixed">Owner&apos;s Tip</p>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-on-tertiary-fixed-variant">
                Listings with night-time garden photography see 40% more engagement in the Moroccan
                luxury market.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Stitch: advertising banner */}
      <div className="group relative h-64 w-full overflow-hidden rounded-[2.5rem] border border-black/10">
        <Image
          src="/stitch/owner-dashboard/img-5.jpg"
          alt="Concierge"
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-primary/90 to-transparent">
          <div className="flex h-full flex-col justify-center px-8 sm:px-12 lg:px-16">
            <p className="max-w-md font-headline text-3xl font-extrabold text-white">
              Elevate Your Property with Majorelle Concierge.
            </p>
            <p className="mt-4 max-w-sm text-sm font-semibold text-white/80">
              Professional staging and drone cinematography for your premium listings.
            </p>
            <button
              type="button"
              className="mt-8 w-fit rounded-full bg-secondary px-8 py-3 text-sm font-extrabold text-white transition-all hover:bg-secondary-container hover:text-on-secondary-container"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

