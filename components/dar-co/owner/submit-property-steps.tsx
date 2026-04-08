"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";

export type SubmitPropertyStepId = "basic-info" | "details" | "amenities" | "media" | "review";

export type SubmitPropertyStep = {
  id: SubmitPropertyStepId;
  label: string;
  href: string;
};

export const SUBMIT_PROPERTY_STEPS: SubmitPropertyStep[] = [
  { id: "basic-info", label: "Basic Info", href: "/owner/submit-property/basic-info" },
  { id: "details", label: "Details", href: "/owner/submit-property/details" },
  { id: "amenities", label: "Amenities", href: "/owner/submit-property/amenities" },
  { id: "media", label: "Media", href: "/owner/submit-property/media" },
  { id: "review", label: "Review", href: "/owner/submit-property/review" },
];

function stepIndex(id: SubmitPropertyStepId) {
  return SUBMIT_PROPERTY_STEPS.findIndex((s) => s.id === id);
}

export function SubmitPropertyStepper({ current }: { current: SubmitPropertyStepId }) {
  const currentIdx = stepIndex(current);

  return (
    <div className="rounded-4xl border border-black/10 bg-white/55 p-5 backdrop-blur supports-backdrop-filter:bg-white/50 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        {SUBMIT_PROPERTY_STEPS.map((step, idx) => {
          const isCurrent = idx === currentIdx;
          const isDone = idx < currentIdx;
          const isLocked = idx > currentIdx;

          return (
            <div key={step.id} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <Link
                href={isLocked ? SUBMIT_PROPERTY_STEPS[currentIdx]?.href ?? step.href : step.href}
                aria-current={isCurrent ? "step" : undefined}
                className={[
                  "inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold transition-all",
                  isCurrent
                    ? "bg-primary text-on-primary shadow-lg shadow-primary/10"
                    : isDone
                      ? "bg-primary/10 text-primary hover:bg-primary/15"
                      : "bg-surface-container-highest text-on-surface-variant hover:bg-surface-container",
                ].join(" ")}
                title={step.label}
              >
                {isDone ? (
                  <span className="inline-flex" aria-hidden>
                    <MaterialIcon name="check" />
                  </span>
                ) : (
                  idx + 1
                )}
              </Link>
              <span
                className={[
                  "truncate text-[11px] font-extrabold uppercase tracking-[0.22em]",
                  isCurrent ? "text-primary" : "text-on-surface-variant",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

