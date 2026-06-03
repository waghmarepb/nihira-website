"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/Icon";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const requirement = String(data.get("requirement") ?? "");
    const throughput = String(data.get("throughput") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(
      `Nihira inquiry — ${requirement}${company ? ` (${company})` : ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nRequirement: ${requirement}\nThroughput: ${throughput}\n\n${message}`,
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-border-subtle bg-surface-container-lowest p-8 md:p-12">
        <p className="font-display text-lg font-semibold text-primary">
          Opening your email client…
        </p>
        <p className="mt-2 text-sm text-on-surface-variant">
          If nothing opens, email us at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-technical-blue"
          >
            {siteConfig.email}
          </a>{" "}
          or call {siteConfig.phones[0].display}.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-border-subtle bg-surface-container-lowest p-8 md:p-12">
      <h2 className="font-display mb-8 flex items-center gap-3 text-xl font-semibold text-primary">
        <Icon name="edit_note" className="text-safety-orange" />
        Specification intake
      </h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-semibold tracking-wide text-on-surface-variant uppercase"
            >
              Full name
            </label>
            <input
              id="name"
              name="name"
              required
              type="text"
              className="w-full border border-border-subtle bg-surface-gray p-4 text-base focus:border-technical-blue focus:ring-1 focus:ring-technical-blue focus:outline-none"
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="company"
              className="text-sm font-semibold tracking-wide text-on-surface-variant uppercase"
            >
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              className="w-full border border-border-subtle bg-surface-gray p-4 text-base focus:border-technical-blue focus:ring-1 focus:ring-technical-blue focus:outline-none"
              placeholder="Organization"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="requirement"
              className="text-sm font-semibold tracking-wide text-on-surface-variant uppercase"
            >
              System requirement
            </label>
            <select
              id="requirement"
              name="requirement"
              className="w-full border border-border-subtle bg-surface-gray p-4 text-base focus:border-technical-blue focus:ring-1 focus:ring-technical-blue focus:outline-none"
            >
              <option>Food &amp; pharma processing line</option>
              <option>Confectionery manufacturing line</option>
              <option>Pasteurization system</option>
              <option>Clean-in-place (CIP) unit</option>
              <option>Custom engineering</option>
            </select>
          </div>
          <div className="space-y-2">
            <label
              htmlFor="throughput"
              className="text-sm font-semibold tracking-wide text-on-surface-variant uppercase"
            >
              Throughput (optional)
            </label>
            <input
              id="throughput"
              name="throughput"
              type="text"
              className="w-full border border-border-subtle bg-surface-gray p-4 text-base focus:border-technical-blue focus:ring-1 focus:ring-technical-blue focus:outline-none"
              placeholder="e.g. 5000 L/hr"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="message"
            className="text-sm font-semibold tracking-wide text-on-surface-variant uppercase"
          >
            Technical specifications / inquiry
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="w-full border border-border-subtle bg-surface-gray p-4 text-base focus:border-technical-blue focus:ring-1 focus:ring-technical-blue focus:outline-none"
            placeholder="Describe your requirements…"
          />
        </div>
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 bg-primary py-5 text-sm font-bold tracking-widest text-on-primary uppercase transition-all hover:bg-primary/90 active:scale-[0.98]"
        >
          Send inquiry
          <Icon name="send" />
        </button>
      </form>
    </div>
  );
}
