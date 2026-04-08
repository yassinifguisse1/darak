"use client";

import { useId, useMemo, useState } from "react";
import { MaterialIcon } from "@/components/dar-co/material-icon";

type SignInPayload = {
  email: string;
  password: string;
  website?: string; // honeypot
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const FIELD =
  "w-full rounded-xl border border-black/10 bg-white py-4 pl-11 pr-4 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 transition-all focus:border-primary/25 focus:ring-2 focus:ring-primary/20";

export function SignInForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  const [values, setValues] = useState<SignInPayload>({
    email: "",
    password: "",
    website: "",
  });

  const issues = useMemo(() => {
    const next: Record<string, string> = {};
    if (values.website?.trim()) next.website = "Bot";
    if (!values.email.trim()) next.email = "E-mail requis.";
    else if (!isEmail(values.email)) next.email = "E-mail invalide.";
    if (!values.password.trim()) next.password = "Mot de passe requis.";
    return next;
  }, [values]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (Object.keys(issues).length) {
      setStatus("error");
      setError("Merci de vérifier les champs.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/auth/sign-in", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(json?.error || "Connexion impossible.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    }
  }

  const disabled = status === "submitting";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-5">
        <div className="space-y-2">
          <label
            className="block px-1 text-sm font-semibold text-on-surface"
            htmlFor={`${id}-email`}
          >
            Adresse Email
          </label>
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-outline-variant group-focus-within:text-primary">
              <span className="inline-flex" aria-hidden>
                <MaterialIcon name="mail" />
              </span>
            </div>
            <input
              id={`${id}-email`}
              value={values.email}
              onChange={(e) => setValues((s) => ({ ...s, email: e.target.value }))}
              className={FIELD}
              placeholder="votre@email.com"
              type="email"
              autoComplete="email"
              disabled={disabled}
              aria-invalid={Boolean(issues.email)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <label className="text-sm font-semibold text-on-surface" htmlFor={`${id}-password`}>
              Mot de passe
            </label>
            <button
              type="button"
              className="text-xs font-bold uppercase tracking-[0.22em] text-secondary hover:text-primary"
              disabled={disabled}
            >
              Mot de passe oublié
            </button>
          </div>
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-outline-variant group-focus-within:text-primary">
              <span className="inline-flex" aria-hidden>
                <MaterialIcon name="lock" />
              </span>
            </div>
            <input
              id={`${id}-password`}
              value={values.password}
              onChange={(e) => setValues((s) => ({ ...s, password: e.target.value }))}
              className={`${FIELD} pr-4`}
              placeholder="••••••••"
              type="password"
              autoComplete="current-password"
              disabled={disabled}
              aria-invalid={Boolean(issues.password)}
            />
          </div>
        </div>
      </div>

      <div className="hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          value={values.website}
          onChange={(e) => setValues((s) => ({ ...s, website: e.target.value }))}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={disabled}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-base font-bold text-on-primary shadow-[0_10px_30px_-22px_rgba(0,51,49,0.55)] transition-all hover:bg-primary/90 disabled:opacity-60"
        >
          Se connecter
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="chevron_right" />
          </span>
        </button>
      </div>

      {status === "success" ? (
        <p className="text-sm font-semibold text-primary">Connexion réussie.</p>
      ) : status === "error" && error ? (
        <p className="text-sm font-semibold text-error">{error}</p>
      ) : null}
    </form>
  );
}

