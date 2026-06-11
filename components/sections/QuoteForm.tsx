"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { serviceSelectOptions, site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "w-full rounded-[4px] border border-coal-700 bg-coal px-4 py-3 font-sans text-[1rem] text-white placeholder:text-steel/60 transition-colors focus:border-volt focus:outline-none focus:ring-2 focus:ring-volt/20";
const labelBase =
  "font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-steel";

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const webhook = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL;

    // Optimistic: flip to success, but fall back to error if the POST fails.
    try {
      if (!webhook) throw new Error("Webhook URL not configured");
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "website-quote-form" }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[8px] border border-coal-700 bg-coal-800 p-10 text-center">
        <CheckCircle size={48} weight="fill" className="text-volt" />
        <p className="font-display text-2xl uppercase text-white">
          You&apos;re all set.
        </p>
        <p className="max-w-sm font-sans text-[1.0625rem] leading-relaxed text-steel">
          Got it — expect a text from {site.phoneDisplay} shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-[8px] border border-coal-700 bg-coal-800 p-6 md:p-8"
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className={labelBase}>
          Name
        </label>
        <input id="name" name="name" type="text" required autoComplete="name" className={inputBase} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className={labelBase}>
          Phone
        </label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputBase} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="address" className={labelBase}>
          Address
        </label>
        <input
          id="address"
          name="address"
          type="text"
          required
          autoComplete="street-address"
          className={inputBase}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="service" className={labelBase}>
          Service
        </label>
        <select id="service" name="service" required defaultValue="" className={inputBase}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceSelectOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 w-full rounded-[4px] bg-volt px-6 py-4 font-sans text-sm font-bold uppercase tracking-[0.04em] text-coal transition-colors hover:bg-volt-dim disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send My Free Quote →"}
      </button>

      {status === "error" ? (
        <p className="font-sans text-[0.8125rem] text-danger">
          Something went wrong sending that. Call or text us at{" "}
          <a href={site.phoneHref} className="font-semibold underline">
            {site.phoneDisplay}
          </a>{" "}
          and we&apos;ll get you a quote.
        </p>
      ) : (
        <p className="font-sans text-[0.8125rem] text-steel">
          We reply by text within the hour during business hours.
        </p>
      )}
    </form>
  );
}
