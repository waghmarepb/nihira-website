import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Confectionery Manufacturing",
  description:
    "High-performance automated confectionery production lines — molding, coating, wrapping, and CIP hygiene.",
};

const features = [
  {
    icon: "clean_hands",
    title: "Clean-in-place (CIP)",
    text: "Automated cleaning cycles for pharmaceutical-grade hygiene every batch.",
  },
  {
    icon: "settings_input_component",
    title: "Modular expansion",
    text: "Add cooling tunnels or secondary wrappers with plug-and-play integration.",
  },
  {
    icon: "query_stats",
    title: "Production analytics",
    text: "Monitor throughput and energy use with modern control interfaces.",
  },
];

export default function ConfectioneryPage() {
  return (
    <>
      <section className="relative flex h-[60vh] w-full items-center overflow-hidden md:h-[80vh]">
        <Image
          src={images.confectioneryHero}
          alt="Confectionery production facility"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-0.5 w-12 bg-safety-orange" />
              <span className="text-sm tracking-[0.2em] text-white">
                Engineering precision
              </span>
            </div>
            <h1 className="font-display mb-6 text-4xl font-bold text-white md:text-5xl">
              Confectionery manufacturing
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/80">
              High-performance automated lines for the global confectionery
              industry — hygiene, speed, and consistency.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-safety-orange px-8 py-4 text-sm font-bold tracking-wider text-white uppercase transition-all hover:brightness-110"
              >
                Get a quote
              </Link>
              <Link
                href="/food-pharma"
                className="border border-white/30 px-8 py-4 text-sm font-bold tracking-wider text-white uppercase backdrop-blur-md transition-all hover:bg-white/10"
              >
                Food &amp; pharma
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-gray py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-12 flex items-start gap-4">
            <div className="w-1 self-stretch bg-safety-orange" />
            <div>
              <span className="mb-1 block text-sm tracking-tight text-outline uppercase">
                Series A / hard candy
              </span>
              <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
                Automated candy lines
              </h2>
            </div>
          </div>

          <div className="obsidian-panel overflow-hidden rounded-lg border border-white/5 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative lg:col-span-8">
                <div className="relative h-[400px] md:h-[500px]">
                  <Image
                    src={images.candyLine}
                    alt="Confectionery manufacturing line"
                    fill
                    className="object-cover mix-blend-luminosity transition-all duration-700 hover:mix-blend-normal"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between border-t border-white/5 p-8 md:border-t-0 md:border-l md:p-12 lg:col-span-4">
                <div>
                  <h4 className="font-display mb-6 border-b border-white/10 pb-4 text-lg font-semibold tracking-widest text-white uppercase">
                    Technical specs
                  </h4>
                  <div className="space-y-6 text-white">
                    <Metric label="Throughput" value="500–2000 kg/hr" />
                    <Metric label="Precision" value="±0.25g" />
                    <Metric label="Footprint" value="12000 × 4500 mm" mono />
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-12 flex w-full items-center justify-center gap-2 border border-white/20 py-4 text-sm font-semibold text-white transition-all hover:bg-white hover:text-black"
                >
                  Request schematics
                  <Icon name="download" className="text-sm" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-3 md:px-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group border border-border-subtle p-8 transition-all hover:border-technical-blue"
            >
              <Icon
                name={f.icon}
                className="mb-6 text-4xl text-primary transition-transform group-hover:scale-110"
              />
              <h5 className="font-display mb-4 text-lg font-semibold text-primary">
                {f.title}
              </h5>
              <p className="text-on-surface-variant">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display mb-6 text-3xl font-bold uppercase md:text-4xl">
            Ready for the production floor?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/70">
            Consult with our engineers to tailor a confectionery line for your
            recipe and factory layout.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-safety-orange px-10 py-5 font-display text-lg font-semibold shadow-xl transition-transform hover:-translate-y-0.5"
          >
            Schedule consultation
          </Link>
        </div>
      </section>
    </>
  );
}

function Metric({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <span className="text-xs text-white/40 uppercase">{label}</span>
      <p
        className={`mt-1 font-bold ${mono ? "font-mono text-lg text-white" : "font-mono text-xl text-technical-blue"}`}
      >
        {value}
      </p>
    </div>
  );
}
