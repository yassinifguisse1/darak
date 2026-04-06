const TYPES = [
  {
    icon: "apartment",
    label: "Apartment",
    blurb: "Centre-ville & résidences neuves",
  },
  {
    icon: "villa",
    label: "Villa",
    blurb: "Jardins, piscines & calme",
  },
  {
    icon: "home_work",
    label: "Riad",
    blurb: "Patrimoine & médina",
  },
  {
    icon: "landscape",
    label: "Land",
    blurb: "Terrains & projets sur mesure",
  },
] as const;

export function HomePropertyTypesSection() {
  return (
    <section
      className="relative z-20 -mt-14 mb-12 px-5 md:-mt-20 md:mb-16 md:px-10 lg:px-12"
      aria-labelledby="property-types-heading"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/70 bg-white/92 shadow-[0_32px_80px_-20px_rgba(0,51,49,0.18),0_0_0_1px_rgba(255,255,255,0.8)_inset] backdrop-blur-2xl ring-1 ring-primary/5 md:rounded-[1.75rem]">
        {/* subtle top accent */}
        <div
          className="h-1 w-full bg-linear-to-r from-transparent via-primary/40 to-transparent"
          aria-hidden
        />

        <div className="px-5 pb-8 pt-7 md:px-10 md:pb-10 md:pt-9">
          <header className="mb-8 text-center md:mb-10">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-primary/55">
              Explorer par catégorie
            </p>
            <h2
              id="property-types-heading"
              className="mx-auto max-w-xl font-headline text-2xl font-extrabold leading-tight tracking-tight text-primary md:text-3xl"
            >
              Choisissez le type de bien qui vous ressemble
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-outline md:text-[0.9375rem]">
              Accédez directement aux collections les plus demandées — sélection
              pensée pour le marché marocain.
            </p>
          </header>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {TYPES.map((item) => (
              <button
                key={item.label}
                type="button"
                className="group relative flex min-h-38 flex-col items-center rounded-2xl border border-black/6 bg-linear-to-b from-white to-surface-container-low/80 p-5 text-center shadow-[0_1px_0_rgba(255,255,255,0.9)_inset] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_20px_48px_-16px_rgba(0,51,49,0.2)] motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:min-h-0 sm:p-6 md:rounded-3xl md:p-7"
              >
                <span
                  className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-primary/0 text-primary opacity-0 transition-all duration-300 group-hover:bg-primary/10 group-hover:opacity-100 motion-reduce:transition-none"
                  aria-hidden
                >
                  <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0">
                    arrow_forward
                  </span>
                </span>

                <div className="mb-4 flex size-13 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary/8 to-primary/14 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] ring-1 ring-primary/10 transition-[color,background-color,transform,box-shadow] duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_12px_28px_-8px_rgba(0,51,49,0.45)] group-hover:ring-primary/30 motion-safe:group-hover:scale-[1.06] motion-reduce:group-hover:scale-100">
                  <span className="material-symbols-outlined text-[1.75rem]">
                    {item.icon}
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-headline text-[0.9375rem] font-bold leading-snug text-primary transition-colors duration-300 md:text-base">
                    {item.label}
                  </span>
                  <span className="text-balance text-[11px] leading-snug text-outline transition-colors duration-300 group-hover:text-on-surface/80 sm:text-xs md:text-[13px] lg:max-w-44">
                    {item.blurb}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
