"use client";

import { useState, type FormEvent } from "react";

import HolidayInvitationCard from "../components/holiday/HolidayInvitationCard"; // HOLIDAY

type Attending = "yes" | "maybe" | "no";
type Status = "idle" | "submitting" | "success" | "error";

const labelClass = "text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[var(--bf-wine-soft)]";
const inputClass =
  "mt-2 w-full rounded-none border border-[rgba(74,31,42,0.25)] bg-white/70 px-4 py-3 text-base text-[var(--bf-ink)] outline-none transition-colors placeholder:text-[rgba(74,31,42,0.4)] focus:border-[var(--bf-wine)]";

export default function HolidayRsvpPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [attending, setAttending] = useState<Attending | "">("");
  const [sentAnswer, setSentAnswer] = useState<Attending | "">("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("submitting");
    setError("");
    try {
      const response = await fetch("/api/holiday-rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          attending,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error ?? "Something went wrong. Please try again.");
      setSentAnswer(attending);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--bf-ivory)] px-4 py-8 text-[var(--bf-ink)] sm:px-5 sm:py-14">
      <HolidayInvitationCard>
        <p className="text-center text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-[var(--bf-wine-soft)]">
          Alva Pilates
        </p>
        <h1 className="mt-4 text-center font-display text-5xl font-normal leading-[1.05] tracking-[-0.01em] text-[var(--bf-wine)] sm:text-6xl">
          Soirée de Noël
        </h1>
        <div className="mx-auto my-6 h-px w-14 bg-[var(--bf-champagne)]" aria-hidden />
        <p className="text-center font-heading text-lg font-medium text-[var(--bf-wine)]">
          Friday, December 18, 2026
        </p>
        <p className="mt-1 text-center text-sm tracking-wide text-[var(--bf-wine-soft)]">
          Alva Pilates · Valencia
        </p>
        <p className="mt-6 text-center text-base leading-[1.8]">
          Join us for festive bites, drinks, time to catch up, and a little surprise from under the tree.
        </p>
        <p className="mt-3 text-center text-sm leading-relaxed text-[var(--bf-wine-soft)]">
          For active Alva members. One RSVP per member. Limited spots available.
        </p>

        {status === "success" ? (
          <div role="status" className="mt-8 border border-[rgba(74,31,42,0.2)] bg-white/60 px-6 py-8 text-center">
            {sentAnswer === "no" ? (
              <>
                <p className="font-display text-2xl leading-snug text-[var(--bf-wine)]">Thanks for letting us know.</p>
                <p className="mt-3 text-base leading-[1.8]">We&apos;ll miss you. Happy holidays from all of us at Alva!</p>
              </>
            ) : (
              <>
                <p className="font-display text-2xl leading-snug text-[var(--bf-wine)]">We got your RSVP!</p>
                <p className="mt-3 text-base leading-[1.8]">
                  Look out for an email confirming your spot or letting you know you&apos;re on the waitlist.
                </p>
              </>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5 border-t border-[rgba(74,31,42,0.2)] pt-8">
            <label className="block">
              <span className={labelClass}>Full name</span>
              <input name="name" type="text" required autoComplete="name" maxLength={100} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Email on your Alva account</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                maxLength={200}
                className={inputClass}
              />
            </label>
            <fieldset>
              <legend className={labelClass}>Will you be joining us?</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    ["yes", "Yes"],
                    ["maybe", "Maybe"],
                    ["no", "No"],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="attending"
                      value={value}
                      required
                      checked={attending === value}
                      onChange={() => setAttending(value)}
                      className="peer sr-only"
                    />
                    <span className="block border border-[rgba(74,31,42,0.25)] bg-white/70 py-3 text-center text-base transition-colors peer-checked:border-[var(--bf-wine)] peer-checked:bg-[var(--bf-wine)] peer-checked:text-[var(--bf-ivory)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--bf-wine)]">
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {/* Honeypot — hidden from people, tempting to bots. */}
            <input
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />
            {status === "error" && (
              <p role="alert" className="text-sm text-[var(--bf-wine)]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full bg-[var(--bf-wine)] px-6 py-4 text-sm font-medium uppercase tracking-[0.16em] text-[var(--bf-ivory)] transition-colors hover:bg-[var(--bf-deep)] disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : attending === "no" ? "Send my reply" : "Request my spot"}
            </button>
          </form>
        )}
      </HolidayInvitationCard>
    </main>
  );
}
