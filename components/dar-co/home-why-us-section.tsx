import Image from "next/image";
import { DAR_CO_HOME_IMAGES } from "./home-images";
import { MaterialIcon } from "./material-icon";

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
          <Image
            src={DAR_CO_HOME_IMAGES.whyUs}
            alt="Service premium Dar &amp; Co"
            width={800}
            height={600}
            className="relative z-10 rounded-[3rem] shadow-2xl"
          />
          <div className="absolute -bottom-10 -right-10 z-0 h-64 w-64 rounded-full bg-secondary-container/30 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
