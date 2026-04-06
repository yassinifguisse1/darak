"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "./material-icon";

const FAQ_ITEMS = [
  {
    question: "Puis-je acheter un bien immobilier au Maroc en tant qu'étranger ?",
    answer:
      "Oui, dans la plupart des cas les non-résidents peuvent acquérir des biens au Maroc, avec quelques nuances selon la nature du terrain ou l'emplacement. Notre équipe vous oriente sur le cadre juridique applicable et les étapes concrètes avant toute offre.",
  },
  {
    question: "Quels frais dois-je prévoir en plus du prix d'achat ?",
    answer:
      "Outre le prix convenu, il faut généralement anticiper les frais d'enregistrement et de formalités, les honoraires d'agence lorsqu'ils s'appliquent, ainsi que les coûts de notaire. Nous vous remettons une fourchette claire dès le premier échange pour éviter les mauvaises surprises.",
  },
  {
    question: "Comment se déroule une visite si je ne suis pas sur place ?",
    answer:
      "Nous organisons des visites sur site avec un interlocuteur dédié, et sur demande des parcours à distance (visioconférence, médias HD) pour pré-sélectionner les biens. Chaque étape est validée avec vous avant déplacement.",
  },
  {
    question: "Combien de temps prend une transaction, en moyenne ?",
    answer:
      "Le délai varie selon le financement, les parties et la complexité du dossier. Comptez souvent plusieurs semaines à quelques mois. Nous pilotons le calendrier avec les notaires et contreparties pour sécuriser les jalons.",
  },
  {
    question: "Comment Dar & Co sélectionne-t-il les propriétés au catalogue ?",
    answer:
      "Nous privilégions des biens d'exception avec une localisation forte, un potentiel patrimonial ou locatif, et une documentation exploitable. Chaque mandat est qualifié avant publication pour protéger votre temps et votre confiance.",
  },
  {
    question: "Proposez-vous un accompagnement pour la revente ou la mise en location ?",
    answer:
      "Oui. Au-delà de l'achat, nous accompagnons propriétaires et investisseurs sur la valorisation, la stratégie de prix et la diffusion auprès de notre réseau. Contactez-nous pour un entretien personnalisé sur vos objectifs.",
  },
] as const;

export function HomeFaqSection() {
  const headingId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      className="bg-surface px-5 py-20 md:px-10 md:py-28 lg:px-12"
      aria-labelledby={headingId}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(260px,320px)] lg:items-start lg:gap-16 xl:gap-20">
          <div>
            <header className="mb-10 md:mb-12">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-secondary">
                Foire aux questions
              </p>
              <h2
                id={headingId}
                className="font-headline text-3xl font-extrabold leading-tight tracking-tight text-primary md:text-4xl"
              >
                Les réponses aux questions qu&apos;on nous pose le plus souvent
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-outline md:text-[1.0625rem]">
                Transparence, cadre légal et déroulé concret : tout ce qu&apos;il
                faut savoir avant de passer à l&apos;étape suivante avec Dar
                &amp; Co.
              </p>
            </header>

            <div className="rounded-3xl border border-black/8 bg-white p-2 shadow-[0_28px_72px_-20px_rgba(0,51,49,0.16)] ring-1 ring-primary/8 md:p-3">
              <ul className="divide-y divide-outline-variant/25">
                {FAQ_ITEMS.map((item, index) => {
                  const open = openIndex === index;
                  const panelId = `faq-panel-${index}`;
                  const triggerId = `faq-trigger-${index}`;

                  return (
                    <li key={item.question} className="px-1 md:px-2">
                      <h3 className="font-headline text-base font-semibold md:text-lg">
                        <button
                          type="button"
                          id={triggerId}
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => toggle(index)}
                          className="flex w-full cursor-pointer items-start gap-3 rounded-2xl px-3 py-4 text-left transition-colors hover:bg-surface-container-low/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:gap-4 md:px-4 md:py-5"
                        >
                          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/8 text-xs font-bold text-primary md:size-9 md:text-sm">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1 pt-0.5 leading-snug text-primary">
                            {item.question}
                          </span>
                          <span
                            className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-black/8 bg-white text-primary transition-transform duration-300 ease-out motion-reduce:transition-none ${
                              open ? "rotate-180" : ""
                            }`}
                            aria-hidden
                          >
                            <MaterialIcon name="expand_more" />
                          </span>
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        aria-hidden={!open}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-3 pb-4 pl-15 pr-14 text-sm leading-relaxed text-outline md:px-4 md:pb-5 md:pl-16 md:text-[0.9375rem]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28">
            <div className="rounded-3xl border border-primary/15 bg-linear-to-br from-primary to-primary-container p-px shadow-[0_28px_60px_-20px_rgba(0,51,49,0.35)]">
              <div className="rounded-[calc(1.5rem-1px)] bg-white/98 p-6 backdrop-blur-sm md:p-8">
                <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                  <MaterialIcon name="support_agent" />
                </div>
                <p className="font-headline text-lg font-bold text-primary md:text-xl">
                  Une question plus précise ?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-outline md:text-[0.9375rem]">
                  Nos conseillers répondent en direct sur le canal de votre
                  choix. Expliquez-nous votre projet : nous revenons vers vous
                  avec une réponse personnalisée.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="mailto:contact@darandco.ma"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-[0_8px_24px_-6px_rgba(0,51,49,0.45)] transition-all hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <MaterialIcon name="mail" />
                    Écrire à l&apos;équipe
                  </Link>
                  <Link
                    href="tel:+212500000000"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-surface-container-low/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <MaterialIcon name="call" />
                    Appeler le bureau
                  </Link>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-outline">
                  Horaires indicatifs : lun.–sam., 9h–19h (GMT+1). Réponse sous
                  24h ouvrées en général.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
