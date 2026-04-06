import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { MaterialIcon } from "./material-icon";

// const IMG_INTERIOR = "/images/moroccan-architecture-interior-arches-zellige-corridor.webp";
// const IMG_FACADE = "/images/moroccan-architecture-carved-arch-door-facade.webp";
const IMG_CTA_PATTERN = "/images/jlij-maghribi-blue-zellij-pattern.webp";

const IMG_INTERIOR = "/images/moroccan-architecture-carved-arch-door-facade.webp";
const IMG_FACADE = "/images/moroccan-architecture-interior-arches-zellige-corridor.webp";

function FilledMaterialIcon({ name }: { name: string }) {
  return (
    <span
      className="material-symbols-outlined text-6xl text-secondary-fixed-dim"
      style={{
        fontVariationSettings:
          "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24",
      }}
      aria-hidden
    >
      {name}
    </span>
  );
}

export function WhyChooseUsContent() {
  return (
    <main className="bg-surface-container-low pt-20">
      <section className="relative flex min-h-[min(100vh,52rem)] items-center overflow-hidden px-5 py-16 md:px-10 md:py-24 lg:px-12">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="z-10 space-y-8">
            <span className="text-sm font-bold uppercase tracking-widest text-secondary">
              Notre héritage
            </span>
            <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tight text-primary md:text-5xl lg:text-7xl">
              Redéfinir l&apos;excellence <br />
              au <span className="text-secondary">Maroc</span>.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant md:text-xl">
              Dar &amp; Co n&apos;est pas une simple plateforme de petites
              annonces. Nous sommes une galerie de prestige, un pont entre
              l&apos;architecture vernaculaire et le luxe contemporain, apportant
              transparence et rigueur au marché marocain.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-3 rounded-xl bg-surface-container-lowest px-5 py-4 shadow-sm ring-1 ring-black/5 md:px-6">
                <span className="text-3xl text-primary [&_.material-symbols-outlined]:text-3xl!">
                  <MaterialIcon name="verified_user" />
                </span>
                <div>
                  <p className="font-bold text-primary">100 % vérifié</p>
                  <p className="text-xs text-on-surface-variant">
                    Expertise juridique complète
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-surface-container-lowest px-5 py-4 shadow-sm ring-1 ring-black/5 md:px-6">
                <span className="text-3xl text-primary [&_.material-symbols-outlined]:text-3xl!">
                  <MaterialIcon name="star_rate" />
                </span>
                <div>
                  <p className="font-bold text-primary">Curations premium</p>
                  <p className="text-xs text-on-surface-variant">
                    Sélection rigoureuse
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <figure className="relative">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-2xl asymmetric-shape">
                <Image
                  src={IMG_INTERIOR}
                  title="Moroccan Architecture Interior with Arches, Zellige and Carved Details"
                  alt="Interior of a traditional Moroccan building with ornate arches, carved plaster walls, hanging lanterns and zellige tile flooring"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  priority
                />
              </div>
              <figcaption className="sr-only">
                Traditional Moroccan interior featuring carved arches, lanterns
                and geometric zellige flooring.
              </figcaption>
            </figure>
            <div className="absolute -bottom-8 -left-8 hidden h-56 w-56 overflow-hidden rounded-2xl border-8 border-surface-container-low lg:block xl:h-64 xl:w-64">
              <Image
                src={IMG_FACADE}
                title="Moroccan Architectural Arch and Decorative Door Facade"
                alt="Close view of a Moroccan building facade with a carved horseshoe arch, intricate wall patterns and an ornate wooden door"
                fill
                className="object-cover"
                sizes="256px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-5 py-20 md:px-10 md:py-24 lg:px-12">
        <div className="mx-auto mb-14 max-w-7xl text-center md:mb-16">
          <h2 className="mb-5 font-headline text-3xl font-bold text-primary md:text-4xl">
            Un modèle de confiance
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-on-surface-variant">
            Contrairement aux plateformes directes, Dar &amp; Co agit comme un
            tiers de confiance. Nous gérons chaque étape pour garantir la
            sécurité et la sérénité des deux parties.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:gap-12 lg:grid-cols-2">
          <div className="rounded-4xl bg-surface-container-lowest p-8 shadow-sm ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1 md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-fixed-dim">
              <span className="text-3xl text-primary">
                <MaterialIcon name="real_estate_agent" />
              </span>
            </div>
            <h3 className="mb-4 font-headline text-2xl font-bold text-primary">
              Pour les propriétaires
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="text-xl font-bold text-secondary">01.</span>
                <p className="text-on-surface-variant">
                  <span className="font-bold text-on-surface">
                    Soumission &amp; étude :
                  </span>{" "}
                  nous analysons la valeur et la situation juridique de votre
                  bien.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="text-xl font-bold text-secondary">02.</span>
                <p className="text-on-surface-variant">
                  <span className="font-bold text-on-surface">
                    Mise en valeur :
                  </span>{" "}
                  shooting professionnel et rédaction marketing par nos experts.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="text-xl font-bold text-secondary">03.</span>
                <p className="text-on-surface-variant">
                  <span className="font-bold text-on-surface">
                    Gestion totale :
                  </span>{" "}
                  filtrage des acheteurs et visites accompagnées par nos
                  courtiers.
                </p>
              </li>
            </ul>
          </div>

          <div className="rounded-4xl bg-primary p-8 text-on-primary shadow-xl ring-1 ring-black/10 transition-transform duration-300 hover:-translate-y-1 md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary-container">
              <span className="text-3xl text-on-secondary-container">
                <MaterialIcon name="search_insights" />
              </span>
            </div>
            <h3 className="mb-4 font-headline text-2xl font-bold">
              Pour les acquéreurs
            </h3>
            <ul className="space-y-6 text-on-primary/85">
              <li className="flex gap-4">
                <span className="text-xl font-bold text-secondary-container">
                  01.
                </span>
                <p>
                  <span className="font-bold text-on-primary">
                    Accès exclusif :
                  </span>{" "}
                  explorez une collection triée sur le volet, sans doublons ni
                  fausses annonces.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="text-xl font-bold text-secondary-container">
                  02.
                </span>
                <p>
                  <span className="font-bold text-on-primary">
                    Accompagnement :
                  </span>{" "}
                  un courtier dédié pour chaque visite, expert de la zone et du
                  type de bien.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="text-xl font-bold text-secondary-container">
                  03.
                </span>
                <p>
                  <span className="font-bold text-on-primary">
                    Négociation &amp; sécurité :
                  </span>{" "}
                  nous pilotons la transaction jusqu&apos;à la signature finale
                  devant notaire.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-5 py-20 md:px-10 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          <div className="space-y-4">
            <div className="mb-2">
              <FilledMaterialIcon name="handshake" />
            </div>
            <h4 className="font-headline text-2xl font-bold text-primary">
              Confiance
            </h4>
            <p className="leading-relaxed text-on-surface-variant">
              Chaque dossier est passé au crible. La transparence n&apos;est
              pas une option, c&apos;est notre fondation.
            </p>
          </div>
          <div className="space-y-4">
            <div className="mb-2">
              <FilledMaterialIcon name="workspace_premium" />
            </div>
            <h4 className="font-headline text-2xl font-bold text-primary">
              Expertise
            </h4>
            <p className="leading-relaxed text-on-surface-variant">
              Nos courtiers sont des spécialistes du terroir marocain, du
              Gueliz de Marrakech à la Kasbah de Tanger.
            </p>
          </div>
          <div className="space-y-4">
            <div className="mb-2">
              <FilledMaterialIcon name="castle" />
            </div>
            <h4 className="font-headline text-2xl font-bold text-primary">
              Héritage
            </h4>
            <p className="leading-relaxed text-on-surface-variant">
              Nous valorisons le patrimoine architectural. Vendre avec nous,
              c&apos;est respecter l&apos;âme du bâti.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-5 pb-20 md:px-10 md:pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="relative flex min-h-88 flex-col justify-between overflow-hidden rounded-[2.5rem] bg-primary p-8 text-white shadow-lg md:col-span-2 md:min-h-100 md:p-12">
              <div className="relative z-10">
                <h2 className="mb-5 font-headline text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                  Prêt à confier votre <br />
                  patrimoine ?
                </h2>
                <p className="mb-8 max-w-md text-lg text-on-primary/70">
                  Rejoignez la collection Dar &amp; Co et bénéficiez d&apos;une
                  visibilité internationale ciblée.
                </p>
                <Link
                  href={ROUTES.vendreVotreBien}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-base font-bold text-on-secondary transition-opacity hover:opacity-90 md:px-10"
                >
                  <span>Confier mon bien</span>
                  <MaterialIcon name="arrow_forward" />
                </Link>
              </div>
              <div className="pointer-events-none absolute bottom-0 right-0 h-full w-1/2 opacity-30">
                <Image
                  src={IMG_CTA_PATTERN}
                  alt="Blue Moroccan zellij pattern texture with traditional geometric decorative details"
                  fill
                  className="object-cover object-right"
                  sizes="50vw"
                  aria-hidden
                />
              </div>
            </div>

            <div className="flex min-h-88 flex-col justify-between rounded-[2.5rem] bg-secondary-container p-8 shadow-md md:min-h-100 md:p-12">
              <div>
                <h2 className="mb-4 font-headline text-2xl font-bold text-on-secondary-container md:text-3xl">
                  Trouver la perle rare
                </h2>
                <p className="mb-6 text-on-secondary-container/80">
                  Découvrez notre catalogue exclusif de propriétés vérifiées.
                </p>
              </div>
              <Link
                href={ROUTES.aVendre}
                className="rounded-full bg-white px-8 py-4 text-center text-base font-bold text-primary transition-colors hover:bg-surface-container"
              >
                Explorer la collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
