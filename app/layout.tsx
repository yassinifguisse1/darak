import type { Metadata } from "next";
import { SiteChrome } from "@/components/dar-co/site-chrome";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dar & Co | Immobilier de Prestige au Maroc",
  description:
    "Immobilier d'exception au Maroc — villas, riads et propriétés de prestige à Marrakech, Casablanca et au-delà.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://darandco.ma"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();

  return (
    <html
      lang="fr"
      className={`${manrope.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
        />
      </head>
      <body
        className="min-h-full bg-background text-on-surface selection:bg-primary selection:text-white"
        suppressHydrationWarning
      >
        <SiteChrome year={year}>{children}</SiteChrome>
      </body>
    </html>
  );
}
