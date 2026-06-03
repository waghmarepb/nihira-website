import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ClientLogos } from "@/components/ClientLogos";
import { SectionHeader } from "@/components/SectionHeader";
import { images } from "@/lib/images";
import { siteConfig } from "@/lib/site";

const benchmarks = [
  { icon: "verified", label: "ISO 9001", sub: "Quality mgmt" },
  { icon: "biotech", label: "GMP", sub: "Manufacturing" },
  { icon: "security", label: "HACCP", sub: "Food safety" },
  { icon: "public", label: "CE-ready", sub: "Global export" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex h-[85vh] w-full items-center overflow-hidden">
        <Image
          src={images.heroHome}
          alt="Industrial food processing facility"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="obsidian-glass absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl border-l-4 border-safety-orange pl-8">
            <h1 className="font-display mb-6 text-4xl leading-none font-bold text-white uppercase md:text-5xl">
              Engineering the future
              <br />
              <span className="text-technical-blue">of food &amp; pharma</span>
            </h1>
            <p className="mb-10 max-w-2xl text-lg text-white/80">
              Precision automation for global production lines — filling,
              hygiene-critical packaging, and turnkey manufacturing solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/food-pharma"
                className="bg-safety-orange px-8 py-4 font-bold tracking-wider text-white transition-all hover:brightness-110 active:scale-95"
              >
                Food &amp; pharma
              </Link>
              <Link
                href="/contact"
                className="border border-white/30 px-8 py-4 font-bold tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95"
              >
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
          <p className="text-lg font-medium text-primary md:text-xl">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      <section className="bg-surface-gray py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeader eyebrow="Sector focus" title="Our expertise" />
          <div className="grid grid-cols-1 border-t border-l border-border-subtle md:grid-cols-2">
            <ExpertiseCard
              number="01"
              title="Food & Pharma"
              description="Hygiene-critical automation for liquid filling, powder handling, and sterile packaging systems meeting international safety standards."
              href="/food-pharma"
              image={images.foodPharma}
              imageAlt="Food and pharma processing line"
            />
            <ExpertiseCard
              number="02"
              title="Confectionery"
              description="Specialized machinery for molding, coating, and high-speed wrapping with efficiency built for production floors."
              href="/confectionery"
              image={images.confectionery}
              imageAlt="Confectionery manufacturing line"
            />
          </div>
        </div>
      </section>

      <ClientLogos />

      <section className="relative overflow-hidden bg-primary py-16 text-white md:py-24">
        <div className="absolute top-0 right-0 h-full w-1/3 translate-x-1/2 skew-x-12 bg-white/5" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-3">
            <div>
              <div className="mb-6 h-1 w-12 bg-safety-orange" />
              <h2 className="font-display mb-4 text-3xl font-bold uppercase">
                Technical benchmarks
              </h2>
              <p className="text-white/60">
                Systems engineered for compliance and seamless integration into
                international supply chains.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:col-span-2">
              {benchmarks.map((b) => (
                <div
                  key={b.label}
                  className="border-l border-white/20 py-4 pl-6"
                >
                  <Icon name={b.icon} className="mb-4 block text-technical-blue" />
                  <div className="font-mono text-2xl font-bold md:text-3xl">
                    {b.label}
                  </div>
                  <div className="text-xs tracking-widest text-white/40 uppercase">
                    {b.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-safety-orange py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-6">
            <div className="bg-primary p-4">
              <Icon name="support_agent" className="text-4xl text-white" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-primary uppercase">
                Talk to our team
              </h3>
              <p className="font-mono text-2xl font-bold text-primary">
                {siteConfig.phones[0].display}
              </p>
              <p className="font-mono text-lg text-primary/80">
                {siteConfig.phones[1].display}
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="w-full bg-primary px-10 py-5 text-center text-sm font-bold tracking-widest text-white uppercase shadow-lg transition-all hover:bg-primary/90 active:scale-95 md:w-auto"
          >
            Request technical review
          </Link>
        </div>
      </section>
    </>
  );
}

function ExpertiseCard({
  number,
  title,
  description,
  href,
  image,
  imageAlt,
}: {
  number: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="group relative overflow-hidden border-r border-b border-border-subtle bg-white">
      <div className="relative aspect-video overflow-hidden grayscale transition-all duration-700 group-hover:grayscale-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="p-8">
        <div className="mb-4 flex items-start justify-between">
          <h3 className="font-display text-xl font-semibold text-primary">
            {title}
          </h3>
          <span className="text-4xl font-bold text-surface-container-highest">
            {number}
          </span>
        </div>
        <p className="mb-6 text-on-surface-variant">{description}</p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 font-bold text-technical-blue transition-transform hover:translate-x-2"
        >
          Learn more
          <Icon name="arrow_forward" />
        </Link>
      </div>
    </div>
  );
}
