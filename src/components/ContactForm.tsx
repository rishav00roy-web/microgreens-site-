"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/lib/content";

/*
 * Standalone contact form for the /contact page.
 *
 * Same submit strategy as ContactPanel on the homepage: POST to
 * NEXT_PUBLIC_FORM_ENDPOINT when one is configured, otherwise hand off to the
 * mail client with the message prefilled. Kept as its own component (rather
 * than reusing ContactPanel) because the field set and layout differ.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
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
        "Website enquiry",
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
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-first-name" className="mb-2 block text-xs font-medium text-foreground">
            First Name
          </label>
          <input
            id="contact-first-name"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className="w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="contact-last-name" className="mb-2 block text-xs font-medium text-foreground">
            Last Name
          </label>
          <input
            id="contact-last-name"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            className="w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-foreground">
          Email Address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          className="w-full resize-y rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full self-start rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-on-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px active:scale-[0.98] disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending" : "Send Message"}
      </button>

      <div className="min-h-[1.5rem]" aria-live="polite">
        {status === "sent" && (
          <p className="flex items-start gap-2 text-sm font-medium text-accent">
            <CheckCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
            Thank you! Your submission has been received.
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
