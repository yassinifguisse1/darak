import type { Metadata } from "next";
import { WhyChooseUsContent } from "@/components/dar-co/why-choose-us-content";

export const metadata: Metadata = {
  title: "Pourquoi nous choisir | Dar & Co",
  description:
    "Dar & Co : tiers de confiance pour l'immobilier de prestige au Maroc. Accompagnement propriétaires et acquéreurs, sélection rigoureuse et expertise locale.",
  openGraph: {
    title: "Pourquoi nous choisir | Dar & Co",
    description:
      "Transparence, expertise et patrimoine — découvrez le modèle Dar & Co.",
  },
};

export default function PourquoiNousChoisirPage() {
  const imagesJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pourquoi nous choisir | Dar & Co",
    description:
      "Dar & Co : tiers de confiance pour l'immobilier de prestige au Maroc. Accompagnement propriétaires et acquéreurs, sélection rigoureuse et expertise locale.",
    primaryImageOfPage: [
      {
        "@type": "ImageObject",
        name: "Moroccan Architecture Interior with Arches, Zellige and Carved Details",
        contentUrl:
          "/images/moroccan-architecture-interior-arches-zellige-corridor.webp",
        caption:
          "Traditional Moroccan interior featuring carved arches, lanterns and geometric zellige flooring.",
        description:
          "This image shows the interior of a traditional Moroccan building with detailed arches, carved plaster ornamentation, hanging lanterns, wooden seating and classic zellige tile flooring. It reflects the elegance of Moroccan architecture and craftsmanship, making it suitable for content about Moroccan design, riads, palaces, heritage buildings and Islamic architecture in Morocco.",
        alternativeHeadline:
          "Interior of a traditional Moroccan building with ornate arches, carved plaster walls, hanging lanterns and zellige tile flooring",
      },
      {
        "@type": "ImageObject",
        name: "Moroccan Architectural Arch and Decorative Door Facade",
        contentUrl:
          "/images/moroccan-architecture-carved-arch-door-facade.webp",
        caption:
          "Decorative Moroccan facade with intricate carved arch and traditional wooden door.",
        description:
          "This image highlights a richly decorated Moroccan architectural facade with a horseshoe arch, detailed carved patterns and a traditional wooden door. It is ideal for SEO content related to Moroccan buildings, traditional Moroccan architecture, historic facades, Islamic design and handcrafted decorative details in Morocco.",
        alternativeHeadline:
          "Close view of a Moroccan building facade with a carved horseshoe arch, intricate wall patterns and an ornate wooden door",
      },
      {
        name: "Blue Moroccan zellij pattern texture with traditional geometric decorative details",
        contentUrl:
          "/images/jlij-maghribi-blue-zellij-pattern.webp",
        caption:
          "Blue Moroccan zellij pattern with traditional geometric detailing.",
        description:
          "This image shows a blue Moroccan zellij-inspired decorative pattern with traditional geometric details. It is suitable for SEO content related to Moroccan zellij, Moroccan craftsmanship, traditional Moroccan decoration, Islamic geometric art, wall patterns and Moroccan design textures.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imagesJsonLd) }}
      />
      <WhyChooseUsContent />
    </>
  );
}
