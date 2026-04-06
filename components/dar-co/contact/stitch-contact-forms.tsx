"use client";

import { useId, useMemo, useState } from "react";
import { MaterialIcon } from "@/components/dar-co/material-icon";

type BasePayload = {
  website?: string; // honeypot
};

type BuyPayload = BasePayload & {
  intent: "buy";
  fullName: string;
  budget: "500k-1m" | "1m-3m" | "3m+";
  destination: "Marrakech" | "Agadir" | "Tanger";
};

type SellPayload = BasePayload & {
  intent: "sell";
  propertyType: string;
  location: string;
  message: string;
};

type PressPayload = BasePayload & {
  intent: "press";
  subject: string;
  email: string;
  message: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

async function postContact(payload: Record<string, unknown>) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const json = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(json?.error || "Impossible d’envoyer le message.");
  }
}

export function StitchContactForms() {
  const buyId = useId();
  const sellId = useId();
  const pressId = useId();

  const [activeDestination, setActiveDestination] = useState<
    BuyPayload["destination"]
  >("Marrakech");

  const [buy, setBuy] = useState<BuyPayload>({
    intent: "buy",
    fullName: "",
    budget: "500k-1m",
    destination: "Marrakech",
    website: "",
  });
  const [sell, setSell] = useState<SellPayload>({
    intent: "sell",
    propertyType: "",
    location: "",
    message: "",
    website: "",
  });
  const [press, setPress] = useState<PressPayload>({
    intent: "press",
    subject: "",
    email: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const pressValidation = useMemo(() => {
    const issues: Record<string, string> = {};
    if (press.website?.trim()) issues.website = "Bot";
    if (!press.subject.trim()) issues.subject = "Objet requis.";
    if (!press.email.trim()) issues.email = "E-mail requis.";
    else if (!isEmail(press.email)) issues.email = "E-mail invalide.";
    if (!press.message.trim() || press.message.trim().length < 20)
      issues.message = "Message trop court (20 caractères minimum).";
    return issues;
  }, [press]);

  async function onSubmitBuy(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus("submitting");
    try {
      await postContact({
        fullName: buy.fullName.trim(),
        intent: "buy",
        budget: buy.budget,
        destination: buy.destination,
        website: buy.website?.trim() || undefined,
        message: `Achat — Destination: ${buy.destination}, Budget: ${buy.budget}`,
        email: "n/a@darandco.ma",
      });
      setStatus("success");
      setBuy((s) => ({ ...s, fullName: "", website: "" }));
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    }
  }

  async function onSubmitSell(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus("submitting");
    try {
      await postContact({
        intent: "sell",
        propertyType: sell.propertyType.trim(),
        location: sell.location.trim(),
        message: sell.message.trim(),
        website: sell.website?.trim() || undefined,
        fullName: "N/A",
        email: "n/a@darandco.ma",
      });
      setStatus("success");
      setSell((s) => ({ ...s, propertyType: "", location: "", message: "", website: "" }));
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    }
  }

  async function onSubmitPress(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const issues = pressValidation;
    if (Object.keys(issues).length) {
      setStatus("error");
      setError("Merci de vérifier les champs du formulaire.");
      return;
    }
    setStatus("submitting");
    try {
      await postContact({
        intent: "press",
        subject: press.subject.trim(),
        email: press.email.trim(),
        message: press.message.trim(),
        website: press.website?.trim() || undefined,
        fullName: "N/A",
      });
      setStatus("success");
      setPress((s) => ({ ...s, subject: "", email: "", message: "", website: "" }));
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    }
  }

  const disabled = status === "submitting";

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <section className="flex h-full flex-col rounded-xl bg-surface-container-lowest p-10 shadow-[0_24px_48px_-12px_rgba(0,51,49,0.08)]">
          <header className="mb-8">
            <span className="mb-4 inline-flex text-4xl text-secondary" aria-hidden>
              <MaterialIcon name="key" />
            </span>
            <h2 className="mb-2 font-headline text-2xl font-bold text-primary">
              Je souhaite acheter
            </h2>
            <p className="text-sm text-on-surface-variant">
              Trouvez votre résidence d&apos;exception parmi notre collection privée.
            </p>
          </header>

          <form onSubmit={onSubmitBuy} className="flex flex-1 flex-col gap-6">
            <div>
              <label
                htmlFor={`${buyId}-fullName`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Nom Complet
              </label>
              <input
                id={`${buyId}-fullName`}
                value={buy.fullName}
                onChange={(e) => setBuy((s) => ({ ...s, fullName: e.target.value }))}
                disabled={disabled}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
                type="text"
                autoComplete="name"
              />
            </div>

            <div>
              <label
                htmlFor={`${buyId}-budget`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Budget Estimé
              </label>
              <select
                id={`${buyId}-budget`}
                value={buy.budget}
                onChange={(e) =>
                  setBuy((s) => ({ ...s, budget: e.target.value as BuyPayload["budget"] }))
                }
                disabled={disabled}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
              >
                <option value="500k-1m">500k€ - 1M€</option>
                <option value="1m-3m">1M€ - 3M€</option>
                <option value="3m+">3M€ +</option>
              </select>
            </div>

            <div>
              <p className="mb-2 block text-xs font-bold text-primary uppercase">
                Destination
              </p>
              <div className="flex flex-wrap gap-2">
                {(["Marrakech", "Agadir", "Tanger"] as const).map((city) => {
                  const active = activeDestination === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        setActiveDestination(city);
                        setBuy((s) => ({ ...s, destination: city }));
                      }}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                        active
                          ? "bg-primary text-on-primary"
                          : "bg-tertiary-fixed-dim text-on-tertiary-fixed-variant hover:bg-primary hover:text-on-primary"
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden">
              <label htmlFor={`${buyId}-website`}>Website</label>
              <input
                id={`${buyId}-website`}
                value={buy.website}
                onChange={(e) => setBuy((s) => ({ ...s, website: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              type="submit"
              disabled={disabled}
              className="mt-auto w-full rounded-full bg-primary py-4 font-headline font-bold text-on-primary transition-all hover:scale-95 disabled:opacity-60"
            >
              Envoyer ma demande
            </button>
          </form>
        </section>

        <section className="flex h-full flex-col rounded-xl bg-surface-container-lowest p-10 shadow-[0_24px_48px_-12px_rgba(0,51,49,0.08)] lg:-mt-8 lg:mb-8">
          <header className="mb-8">
            <span className="mb-4 inline-flex text-4xl text-secondary" aria-hidden>
              <MaterialIcon name="sell" />
            </span>
            <h2 className="mb-2 font-headline text-2xl font-bold text-primary">
              Je souhaite vendre
            </h2>
            <p className="text-sm text-on-surface-variant">
              Confiez-nous l&apos;exclusivité de votre bien pour une visibilité ciblée.
            </p>
          </header>

          <form onSubmit={onSubmitSell} className="flex flex-1 flex-col gap-6">
            <div>
              <label
                htmlFor={`${sellId}-propertyType`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Type de Bien
              </label>
              <input
                id={`${sellId}-propertyType`}
                value={sell.propertyType}
                onChange={(e) =>
                  setSell((s) => ({ ...s, propertyType: e.target.value }))
                }
                disabled={disabled}
                placeholder="Riad, Villa, Palais..."
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
                type="text"
              />
            </div>

            <div>
              <label
                htmlFor={`${sellId}-location`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Localisation
              </label>
              <input
                id={`${sellId}-location`}
                value={sell.location}
                onChange={(e) => setSell((s) => ({ ...s, location: e.target.value }))}
                disabled={disabled}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
                type="text"
              />
            </div>

            <div>
              <label
                htmlFor={`${sellId}-message`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Message
              </label>
              <textarea
                id={`${sellId}-message`}
                value={sell.message}
                onChange={(e) => setSell((s) => ({ ...s, message: e.target.value }))}
                disabled={disabled}
                rows={3}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
              />
            </div>

            <div className="hidden">
              <label htmlFor={`${sellId}-website`}>Website</label>
              <input
                id={`${sellId}-website`}
                value={sell.website}
                onChange={(e) => setSell((s) => ({ ...s, website: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              type="submit"
              disabled={disabled}
              className="mt-auto w-full rounded-full bg-secondary py-4 font-headline font-bold text-on-secondary transition-all hover:scale-95 disabled:opacity-60"
            >
              Demander une estimation
            </button>
          </form>
        </section>

        <section className="flex h-full flex-col rounded-xl bg-surface-container-lowest p-10 shadow-[0_24px_48px_-12px_rgba(0,51,49,0.08)]">
          <header className="mb-8">
            <span className="mb-4 inline-flex text-4xl text-secondary" aria-hidden>
              <MaterialIcon name="contact_support" />
            </span>
            <h2 className="mb-2 font-headline text-2xl font-bold text-primary">
              Support &amp; Presse
            </h2>
            <p className="text-sm text-on-surface-variant">
              Pour toute autre question ou demande de collaboration média.
            </p>
          </header>

          <form onSubmit={onSubmitPress} className="flex flex-1 flex-col gap-6">
            <div>
              <label
                htmlFor={`${pressId}-subject`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Objet
              </label>
              <input
                id={`${pressId}-subject`}
                value={press.subject}
                onChange={(e) => setPress((s) => ({ ...s, subject: e.target.value }))}
                disabled={disabled}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
                type="text"
                aria-invalid={Boolean(pressValidation.subject)}
              />
            </div>

            <div>
              <label
                htmlFor={`${pressId}-email`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                E-mail
              </label>
              <input
                id={`${pressId}-email`}
                value={press.email}
                onChange={(e) => setPress((s) => ({ ...s, email: e.target.value }))}
                disabled={disabled}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
                type="email"
                aria-invalid={Boolean(pressValidation.email)}
              />
            </div>

            <div>
              <label
                htmlFor={`${pressId}-message`}
                className="mb-2 block text-xs font-bold text-primary uppercase"
              >
                Votre Message
              </label>
              <textarea
                id={`${pressId}-message`}
                value={press.message}
                onChange={(e) => setPress((s) => ({ ...s, message: e.target.value }))}
                disabled={disabled}
                rows={3}
                className="w-full rounded-lg bg-surface-container-highest px-4 py-3 border-none outline-none transition-all focus:bg-surface-container-lowest focus:ring-1 focus:ring-surface-tint disabled:opacity-60"
                aria-invalid={Boolean(pressValidation.message)}
              />
            </div>

            <div className="hidden">
              <label htmlFor={`${pressId}-website`}>Website</label>
              <input
                id={`${pressId}-website`}
                value={press.website}
                onChange={(e) => setPress((s) => ({ ...s, website: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              type="submit"
              disabled={disabled}
              className="mt-auto w-full rounded-full bg-surface-container-highest py-4 font-headline font-bold text-primary transition-all hover:bg-primary hover:text-on-primary disabled:opacity-60"
            >
              Contact Presse
            </button>
          </form>
        </section>
      </div>

      {status === "error" && error ? (
        <p className="mt-6 text-sm font-semibold text-error">{error}</p>
      ) : status === "success" ? (
        <p className="mt-6 text-sm font-semibold text-primary">
          Merci. Votre demande a été envoyée.
        </p>
      ) : null}
    </>
  );
}

