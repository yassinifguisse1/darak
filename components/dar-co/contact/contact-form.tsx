"use client";

import { useId, useMemo, useState } from "react";
import { MaterialIcon } from "@/components/dar-co/material-icon";

type ContactPayload = {
  fullName: string;
  email: string;
  phone?: string;
  cityInterest?: string;
  intent?: "buy" | "rent" | "sell" | "invest" | "other";
  budget?: string;
  message: string;
  website?: string; // honeypot
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function normalize(payload: ContactPayload): ContactPayload {
  return {
    ...payload,
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    phone: payload.phone?.trim() || undefined,
    cityInterest: payload.cityInterest?.trim() || undefined,
    budget: payload.budget?.trim() || undefined,
    message: payload.message.trim(),
    website: payload.website?.trim() || undefined,
  };
}

export function ContactForm() {
  const formId = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const [values, setValues] = useState<ContactPayload>({
    fullName: "",
    email: "",
    phone: "",
    cityInterest: "",
    intent: "buy",
    budget: "",
    message: "",
    website: "",
  });

  const validation = useMemo(() => {
    const v = normalize(values);
    const issues: Record<string, string> = {};
    if (v.website) issues.website = "Bot";
    if (!v.fullName) issues.fullName = "Votre nom est requis.";
    if (!v.email) issues.email = "Votre e-mail est requis.";
    else if (!isEmail(v.email)) issues.email = "E-mail invalide.";
    if (!v.message || v.message.length < 20)
      issues.message = "Merci d’ajouter au moins 20 caractères.";
    return { ok: Object.keys(issues).length === 0, issues, normalized: v };
  }, [values]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!validation.ok) {
      setStatus("error");
      setError("Merci de vérifier les champs du formulaire.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(validation.normalized),
      });

      if (!res.ok) {
        const json = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(json?.error || "Impossible d’envoyer le message.");
      }

      setStatus("success");
      setValues({
        fullName: "",
        email: "",
        phone: "",
        cityInterest: "",
        intent: "buy",
        budget: "",
        message: "",
        website: "",
      });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    }
  }

  const disabled = status === "submitting";
  const issues = validation.issues;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-fullName`}
            className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
          >
            Nom complet
          </label>
          <input
            id={`${formId}-fullName`}
            value={values.fullName}
            onChange={(e) => setValues((s) => ({ ...s, fullName: e.target.value }))}
            autoComplete="name"
            disabled={disabled}
            className="mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
            placeholder="Ex: Yassin El Amrani"
            aria-invalid={Boolean(issues.fullName)}
          />
          {issues.fullName ? (
            <p className="mt-2 text-xs font-semibold text-error">{issues.fullName}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
          >
            E-mail
          </label>
          <input
            id={`${formId}-email`}
            value={values.email}
            onChange={(e) => setValues((s) => ({ ...s, email: e.target.value }))}
            autoComplete="email"
            disabled={disabled}
            type="email"
            className="mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
            placeholder="vous@exemple.com"
            aria-invalid={Boolean(issues.email)}
          />
          {issues.email ? (
            <p className="mt-2 text-xs font-semibold text-error">{issues.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
          >
            Téléphone (optionnel)
          </label>
          <input
            id={`${formId}-phone`}
            value={values.phone}
            onChange={(e) => setValues((s) => ({ ...s, phone: e.target.value }))}
            autoComplete="tel"
            disabled={disabled}
            className="mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
            placeholder="+212 …"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-cityInterest`}
            className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
          >
            Ville d’intérêt (optionnel)
          </label>
          <input
            id={`${formId}-cityInterest`}
            value={values.cityInterest}
            onChange={(e) =>
              setValues((s) => ({ ...s, cityInterest: e.target.value }))
            }
            disabled={disabled}
            className="mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
            placeholder="Marrakech, Agadir…"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-intent`}
            className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
          >
            Objet
          </label>
          <select
            id={`${formId}-intent`}
            value={values.intent}
            onChange={(e) =>
              setValues((s) => ({ ...s, intent: e.target.value as ContactPayload["intent"] }))
            }
            disabled={disabled}
            className="mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
          >
            <option value="buy">Achat</option>
            <option value="rent">Location</option>
            <option value="sell">Vente</option>
            <option value="invest">Investissement</option>
            <option value="other">Autre</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-budget`}
            className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
          >
            Budget (optionnel)
          </label>
          <input
            id={`${formId}-budget`}
            value={values.budget}
            onChange={(e) => setValues((s) => ({ ...s, budget: e.target.value }))}
            disabled={disabled}
            className="mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
            placeholder="Ex: 3.5M MAD, 450k€…"
          />
        </div>

        <div className="hidden">
          <label htmlFor={`${formId}-website`}>Website</label>
          <input
            id={`${formId}-website`}
            value={values.website}
            onChange={(e) => setValues((s) => ({ ...s, website: e.target.value }))}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block text-xs font-bold uppercase tracking-[0.22em] text-outline"
        >
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          value={values.message}
          onChange={(e) => setValues((s) => ({ ...s, message: e.target.value }))}
          disabled={disabled}
          rows={6}
          className="mt-2 w-full resize-y rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
          placeholder="Décrivez votre projet (type de bien, nombre de chambres, quartier, timeline, financement, etc.)."
          aria-invalid={Boolean(issues.message)}
        />
        {issues.message ? (
          <p className="mt-2 text-xs font-semibold text-error">{issues.message}</p>
        ) : (
          <p className="mt-2 text-xs text-outline">
            Minimum 20 caractères. Plus vous êtes précis, plus la shortlist sera
            pertinente.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={disabled}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-on-primary shadow-[0_10px_30px_-18px_rgba(0,51,49,0.7)] transition-opacity hover:opacity-95 disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <span className="inline-flex animate-spin" aria-hidden>
                <MaterialIcon name="progress_activity" />
              </span>
              Envoi…
            </>
          ) : (
            <>
              <MaterialIcon name="send" /> Envoyer
            </>
          )}
        </button>

        <div className="text-sm">
          {status === "success" ? (
            <p className="font-semibold text-primary">
              Message envoyé. Nous revenons vers vous très vite.
            </p>
          ) : status === "error" && error ? (
            <p className="font-semibold text-error">{error}</p>
          ) : (
            <p className="text-outline">
              En envoyant, vous acceptez d’être recontacté par Dar &amp; Co.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

