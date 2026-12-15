"use client";

import { useState, type FormEvent } from "react";
import { speakingFormats } from "@/data/bio";
import { site } from "@/data/site";

/**
 * Speaking-inquiry form.
 *
 * With no configuration it opens the visitor's own email app with the inquiry
 * pre-written and addressed to Prof. Kwall, so it works without a server.
 * Set NEXT_PUBLIC_FORM_ENDPOINT (a Formspree-style URL that accepts a JSON POST)
 * and it submits in the background instead. See README.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "opened" | "error";

const field =
  "mt-1.5 block w-full border border-line bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-ink";
const label = "block text-sm font-medium";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot: bots fill this hidden field

    if (!ENDPOINT) {
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Organization: ${data.organization || "—"}`,
        `Proposed date(s): ${data.dates || "—"}`,
        `Engagement: ${data.engagement}`,
        `Format: ${data.format}`,
        "",
        data.message,
      ].join("\n");
      const subject = `Speaking inquiry from ${data.organization || data.name}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className={label}>
          Organization <span className="font-normal text-muted">(optional)</span>
          <input name="organization" autoComplete="organization" className={field} />
        </label>
        <label className={label}>
          Proposed date(s) <span className="font-normal text-muted">(optional)</span>
          <input name="dates" placeholder="e.g. Spring 2027" className={field} />
        </label>
        <label className={label}>
          Engagement
          <select name="engagement" defaultValue="Book talk on Polarized" className={field}>
            <option>Book talk on Polarized</option>
            {speakingFormats.map((f) => (
              <option key={f}>{f}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label className={label}>
          Format
          <select name="format" defaultValue="In person" className={field}>
            <option>In person</option>
            <option>Virtual</option>
            <option>Either</option>
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          About the event
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Audience, topic of interest, location, and anything else that would help."
            className={field}
          />
        </label>
        {/* Honeypot: hidden from people, tempting to bots. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send inquiry"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-muted">
          {status === "sent" && "Thank you. Your inquiry has been sent."}
          {status === "opened" &&
            `Your email app should have opened with the inquiry ready to send. If it didn’t, write to ${site.email}.`}
          {status === "error" && `Something went wrong. Please email ${site.email} directly.`}
        </p>
      </div>
    </form>
  );
}
