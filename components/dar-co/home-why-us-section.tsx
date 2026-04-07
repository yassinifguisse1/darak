import Image from "next/image";
import { DAR_CO_HOME_IMAGES } from "./home-images";
import { MaterialIcon } from "./material-icon";

const WHY_US_IMAGE = {
  title: "Moroccan Real Estate Agent Meeting Client in Modern Office",
  alt: "Moroccan real estate agent and client shaking hands in a modern office during a property meeting",
  caption:
    "Real estate agent and client shaking hands after a successful property meeting in Morocco.",
  description:
    "This image shows a professional real estate meeting in Morocco, with a real estate agent and client shaking hands in a modern office environment. It is ideal for SEO content related to real estate in Morocco, property consulting, buying property, real estate agencies, investment services and professional business meetings.",
} as const;

const FEATURES = [
  {
    icon: "verified_user",
    title: "Trusted Brokerage",
    text: "Une transparence totale dans chaque transaction.",
  },
  {
    icon: "local_library",
    title: "Expert Local Knowledge",
    text: "Une maîtrise parfaite des quartiers et du marché.",
  },
  {
    icon: "lock_person",
    title: "No Direct Owner Contact",
    text: "Nous gérons tout pour votre sérénité.",
  },
  {
    icon: "chat",
    title: "Direct WhatsApp Support",
    text: "Une réactivité immédiate 7j/7.",
  },
] as const;

export function HomeWhyUsSection() {
  return (
    <section className="bg-surface px-6 py-24 text-on-surface md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row">
        <div className="lg:w-1/2">
          <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-secondary">
            Pourquoi Dar &amp; Co
          </span>
          <h2 className="mb-8 text-4xl font-extrabold leading-tight text-primary md:text-5xl">
            L&apos;expertise locale au service de l&apos;excellence mondiale.
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="h-fit rounded-2xl bg-primary/5 p-3">
                  <MaterialIcon name={f.icon} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-primary">{f.title}</h4>
                  <p className="text-sm text-outline">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative lg:w-1/2">
          <figure className="relative z-10 m-0">
            <Image
              src={DAR_CO_HOME_IMAGES.whyUs}
              alt={WHY_US_IMAGE.alt}
              title={WHY_US_IMAGE.title}
              width={700}
              height={600}
              className="rounded-[3rem] shadow-2xl"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <figcaption className="sr-only">
              {WHY_US_IMAGE.caption} {WHY_US_IMAGE.description}
            </figcaption>
          </figure>
          <div className="absolute -bottom-10 -right-10 z-0 h-64 w-64 rounded-full bg-secondary-container/30 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
