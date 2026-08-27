"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/lib/content";

/*
 * Chef collaboration sign-up form for /cooking-infinity.
 *
 * Same submit strategy as ContactForm and the homepage ContactPanel: POST to
 * NEXT_PUBLIC_FORM_ENDPOINT when configured, otherwise hand off to the mail
 * client with the message prefilled.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

export function CookingApplicationForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!ENDPOINT) {
      const body = Object.entries(data)
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n");
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
        "Cooking With Infinity — chef collaboration",
      )}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 text-left">
      <div>
        <label htmlFor="cooking-restaurant" className="sr-only">
          Restaurant Name
        </label>
        <input
          id="cooking-restaurant"
          name="restaurant"
          type="text"
          required
          placeholder="Restaurant Name"
          className="w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="cooking-email" className="sr-only">
          Email Address
        </label>
        <input
          id="cooking-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email Address"
          className="w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="cooking-idea" className="sr-only">
          Tell us about your dish idea
        </label>
        <textarea
          id="cooking-idea"
          name="dishIdea"
          rows={4}
          required
          placeholder="Tell us about your dish idea..."
          className="w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-on-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px active:scale-[0.98] disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Submit Application"}
      </button>

      <div className="min-h-[1.5rem]" aria-live="polite">
        {status === "sent" && (
          <p className="flex items-start gap-2 text-sm font-medium text-accent">
            <CheckCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
            Thank you! We&apos;ll be in touch to schedule your feature.
          </p>
        )}
        {status === "error" && (
          <p className="flex items-start gap-2 text-sm text-muted">
            <WarningCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
            Something went wrong while submitting the form. Email us at {SITE.email}.
          </p>
        )}
      </div>
    </form>
  );
}
