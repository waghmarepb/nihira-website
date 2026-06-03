import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/SectionHeader";
import { aboutContent } from "@/lib/about";
import { images } from "@/lib/images";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nihira Food Engineering LLP — Pune-based manufacturer of food, pharma, and confectionery processing machinery since 2010.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[40vh] items-center overflow-hidden md:min-h-[50vh]">
        <Image
          src={images.heroHome}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="obsidian-glass absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="max-w-3xl border-l-4 border-safety-orange pl-8">
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-technical-blue uppercase">
              Since {aboutContent.founded}
            </p>
            <h1 className="font-display mb-4 text-4xl font-bold text-white uppercase md:text-5xl">
              About {siteConfig.legalName}
            </h1>
            <p className="text-lg text-white/80">{siteConfig.tagline}</p>
            <p className="mt-4 font-display text-xl font-semibold tracking-wide text-safety-orange">
              {aboutContent.motto}
            </p>
          </div>
        </div>
      </section>

      <section className="blueprint-bg py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeader eyebrow="Company profile" title="Our history" />
          <div className="max-w-3xl space-y-6 text-on-surface-variant">
            {aboutContent.history.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-surface-gray py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 md:grid-cols-4 md:px-6">
          {aboutContent.highlights.map((item) => (
            <div
              key={item.label}
              className="border-l border-border-subtle py-2 pl-6 even:border-l-0 even:pl-0 md:even:border-l md:even:pl-6"
            >
              <p className="font-display text-3xl font-bold text-primary md:text-4xl">
                {item.value}
              </p>
              <p className="text-sm font-semibold tracking-wide text-on-surface-variant uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader eyebrow="Partnership" title="Why we" />
              <ul className="space-y-4">
                {aboutContent.whyUs.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-border-subtle pb-4"
                  >
                    <Icon
                      name="check_circle"
                      className="mt-0.5 shrink-0 text-technical-blue"
                    />
                    <span className="font-medium text-primary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border-subtle bg-white p-8">
              <h3 className="font-display mb-6 text-xl font-bold text-primary">
                Visit our facility
              </h3>
              <div className="mb-6 space-y-3 text-sm text-on-surface-variant">
                <div className="flex items-start gap-3">
                  <Icon name="location_on" className="shrink-0 text-safety-orange" />
                  <span>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                  </span>
                </div>
                {siteConfig.phones.map((phone) => (
                  <div key={phone.href} className="flex items-center gap-3">
                    <Icon name="call" className="shrink-0 text-safety-orange" />
                    <a
                      href={phone.href}
                      className="hover:text-technical-blue"
                    >
                      {phone.display}
                    </a>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <Icon name="mail" className="shrink-0 text-safety-orange" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-technical-blue"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-on-primary transition-all hover:bg-primary/90 active:scale-95"
              >
                Contact our team
                <Icon name="arrow_forward" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-surface-gray py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display mb-6 text-2xl font-bold text-primary">
            Location
          </h2>
          <div className="aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-white md:aspect-[21/9]">
            <iframe
              title="Nihira Food Engineering on Google Maps"
              src={siteConfig.address.mapsEmbed}
              className="size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display mb-4 text-3xl font-bold uppercase">
            Ready to work with us?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-white/70">
            Tell us about your production requirements — we will help engineer
            the right solution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-safety-orange px-8 py-4 font-bold tracking-wider text-white transition-all hover:brightness-110 active:scale-95"
            >
              Get a quote
            </Link>
            <Link
              href="/food-pharma"
              className="border border-white/30 px-8 py-4 font-bold tracking-wider backdrop-blur-md transition-all hover:bg-white/10"
            >
              Our capabilities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
