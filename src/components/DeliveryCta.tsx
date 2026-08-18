"use client";

import { useState } from "react";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";

const ZONES = ["M4C", "M4M", "M5A", "M5V", "M6J", "M6P"];

type Status =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "covered"; code: string }
  | { kind: "outside"; code: string }
  | { kind: "invalid" };

export function DeliveryCta() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function check(e: React.FormEvent) {
    e.preventDefault();
    const value = code.trim().toUpperCase();
    if (!/^[A-Z]\d[A-Z]$/.test(value)) {
      setStatus({ kind: "invalid" });
      return;
    }
    setStatus({ kind: "checking" });
    // Mock lookup. Swap for the real zone API before launch.
    window.setTimeout(() => {
      setStatus(
        ZONES.includes(value)
          ? { kind: "covered", code: value }
          : { kind: "outside", code: value }
      );
    }, 500);
  }

  return (
    <section
      id="delivery"
      className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32"
    >
      {/* Information surface: shape rule 3, square with a hairline. */}
      <div className="grid grid-cols-1 gap-12 border border-foreground/10 bg-surface p-8 sm:p-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="mb-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl">
            Do we deliver to you?
          </h2>
          <p className="mb-8 text-lg text-muted">
            Cut greens travel by our own van, so the zone is small on purpose. We are
            adding neighbourhoods as the harvest grows.
          </p>
          <ul className="flex flex-wrap gap-2">
            {ZONES.map((zone) => (
              <li
                key={zone}
                className="rounded-full border border-foreground/15 px-4 py-1.5 font-mono text-sm text-muted"
              >
                {zone}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={check} noValidate className="flex flex-col justify-center">
          <label htmlFor="postal" className="mb-2 text-sm font-medium">
            Postal code
          </label>
          <input
            id="postal"
            name="postal"
            value={code}
            maxLength={3}
            autoComplete="postal-code"
            onChange={(e) => {
              setCode(e.target.value);
              setStatus({ kind: "idle" });
            }}
            aria-describedby="postal-help"
            aria-invalid={status.kind === "invalid"}
            className="h-14 rounded-full border border-foreground/20 bg-background px-6 text-lg placeholder:text-muted focus:border-accent focus:outline-none"
            placeholder="M4C"
          />
          <p id="postal-help" className="mt-2 text-sm text-muted">
            First three characters only.
          </p>

          <button
            type="submit"
            disabled={status.kind === "checking"}
            className="mt-6 flex h-14 items-center justify-center rounded-full bg-accent px-8 text-sm font-medium whitespace-nowrap text-white transition-transform hover:-translate-y-px active:scale-[0.98] disabled:opacity-60"
          >
            {status.kind === "checking" ? "Checking" : "Check my address"}
          </button>

          <div className="mt-4 min-h-[3rem]" aria-live="polite">
            {status.kind === "invalid" && (
              <p className="flex items-start gap-2 text-sm text-muted">
                <WarningCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
                That is not a postal code. Try three characters, like M4C.
              </p>
            )}
            {status.kind === "covered" && (
              <p className="flex items-start gap-2 text-sm font-medium text-accent">
                <CheckCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
                {status.code} is in the zone. Order by Sunday 6pm for Tuesday.
              </p>
            )}
            {status.kind === "outside" && (
              <p className="flex items-start gap-2 text-sm text-muted">
                <WarningCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0" />
                Not {status.code} yet. Leave your email and we will tell you when we
                reach it.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
