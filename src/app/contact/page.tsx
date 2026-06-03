import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Submit specifications for food processing and confectionery systems. Nihira Food Engineering, Pune.",
};

export default function ContactPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-primary py-16 text-white md:py-24">
        <div className="technical-grid-bg absolute inset-0 opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-4 flex items-center gap-4">
            <div className="h-12 w-1 bg-safety-orange" />
            <div>
              <p className="text-sm tracking-widest text-white/60">
                Technical operations
              </p>
              <h1 className="font-display text-4xl font-bold uppercase md:text-5xl">
                Contact &amp; support
              </h1>
            </div>
          </div>
          <p className="max-w-2xl text-lg text-white/70">
            Share your line requirements — our engineering team will review and
            respond as soon as possible.
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-16 md:grid-cols-12 md:px-6 md:py-24 lg:gap-6">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="border-l-4 border-safety-orange bg-inverse-surface p-8 text-inverse-on-surface">
            <h3 className="font-display mb-6 text-lg font-semibold uppercase">
              Direct support
            </h3>
            <div className="space-y-4 border-t border-white/10 pt-6">
              {siteConfig.phones.map((phone) => (
                <div key={phone.href} className="flex items-center gap-3">
                  <Icon name="call" className="text-safety-orange" />
                  <div>
                    <p className="text-xs text-white/50 uppercase">
                      {phone.label}
                    </p>
                    <a
                      href={phone.href}
                      className="font-medium hover:text-technical-blue"
                    >
                      {phone.display}
                    </a>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <Icon name="mail" className="text-safety-orange" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-technical-blue"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="location_on" className="text-safety-orange" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </span>
              </div>
            </div>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-safety-orange px-6 py-3 text-sm font-bold text-white"
            >
              <Icon name="chat" filled />
              WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6 border border-border-subtle bg-surface-gray p-6 md:grid-cols-2">
            <Stat value="24/7" label="Support availability" />
            <Stat value="2" label="Product verticals" />
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-2xl font-semibold text-primary">{value}</p>
      <p className="text-xs font-semibold tracking-wide text-on-surface-variant uppercase">
        {label}
      </p>
    </div>
  );
}
