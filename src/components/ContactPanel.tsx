"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle,
  EnvelopeSimple,
  MapPin,
  Phone,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";
import { CONTACT, SITE } from "@/lib/content";

/*
 * The two-column panel that held the delivery-zone checker.
 *
 * Infinity Greens publishes no delivery zones, so there is nothing to check against;
 * ordering runs through their Local Line shop. The slot keeps its shape -- details on
 * the left, a form on the right -- and becomes the contact form the live site has.
 *
 * The live form posts to Webflow's own handler, which does not exist outside Webflow.
 * Rather than pretend a message was delivered, this posts to NEXT_PUBLIC_FORM_ENDPOINT
 * when one is configured and otherwise hands off to the mail client with the message
 * prefilled. Both paths end somewhere real.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const DETAILS = [
  { icon: Phone, label: SITE.phone, href: `tel:${SITE.phoneHref}` },
  { icon: EnvelopeSimple, label: SITE.email, href: `mailto:${SITE.email}` },
  {
    icon: MapPin,
    label: SITE.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(SITE.address)}`,
  },
];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactPanel() {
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
    <section
      id="contact"
      className="relative z-[2] mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32"
    >
      {/* Information surface: shape rule 3, square with a hairline. */}
      <div className="grid grid-cols-1 gap-12 border border-foreground/12 bg-surface p-8 sm:p-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden />
            Contact
          </p>
          <h2 className="font-display mb-5 text-3xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-4xl">
            Get in touch with Infinity Green
          </h2>
          <p className="mb-8 leading-relaxed text-muted">{CONTACT.heading}</p>

          <ul className="flex flex-col gap-4">
            {DETAILS.map((detail) => (
              <li key={detail.label}>
                <a
                  href={detail.href}
                  target={detail.href.startsWith("http") ? "_blank" : undefined}
                  rel={detail.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-start gap-3 text-muted transition-colors hover:text-foreground"
                >
                  <detail.icon
                    weight="fill"
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                  />
                  {detail.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col justify-center">
          <label htmlFor="contact-name" className="mb-2 text-sm font-medium">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            className="mb-5 h-14 rounded-full border border-foreground/20 bg-background/60 px-6 text-lg placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <label htmlFor="contact-email" className="mb-2 text-sm font-medium">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mb-5 h-14 rounded-full border border-foreground/20 bg-background/60 px-6 text-lg placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <label htmlFor="contact-message" className="mb-2 text-sm font-medium">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            className="resize-y rounded-3xl border border-foreground/20 bg-background/60 p-5 text-lg placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 flex h-14 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold whitespace-nowrap text-on-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px active:scale-[0.98] disabled:opacity-60"
          >
            {status === "sending" ? "Sending" : "Send message"}
          </button>

          <div className="mt-4 min-h-[3rem]" aria-live="polite">
            {status === "sent" && (
              <p className="flex items-start gap-2 text-sm font-medium text-accent">
                <CheckCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
                Thank you! Your submission has been received.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-start gap-2 text-sm text-muted">
                <WarningCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
                Something went wrong while submitting the form. Email us at{" "}
                {SITE.email}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
