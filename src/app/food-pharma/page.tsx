import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Food & Pharma Systems",
  description:
    "Precision-engineered automated systems for high-hygiene food processing and pharmaceutical manufacturing.",
};

const specs = [
  { icon: "settings_b_roll", label: "Material", value: "SS 316L / SS 304" },
  { icon: "bolt", label: "Drive system", value: "Servo-driven precision" },
  { icon: "memory", label: "Automation", value: "PLC-controlled" },
  { icon: "verified_user", label: "Compliance", value: "FDA & CE aligned" },
  { icon: "water_drop", label: "Cleaning", value: "CIP/SIP integrated" },
  { icon: "speed", label: "Throughput", value: "Variable 40–120 BPM" },
];

export default function FoodPharmaPage() {
  return (
    <div className="blueprint-bg">
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-4 flex items-center gap-4">
          <div className="h-6 w-1 bg-safety-orange" />
          <span className="text-sm font-semibold tracking-[0.2em] text-technical-blue uppercase">
            Engineering excellence
          </span>
        </div>
        <h1 className="font-display mb-6 text-4xl font-bold text-primary md:text-5xl">
          Food &amp; pharma systems
        </h1>
        <p className="max-w-2xl text-lg text-on-surface-variant">
          Precision-engineered automated systems for high-hygiene food processing
          and pharmaceutical manufacturing — built to international hygiene
          standards.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-24">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
          <div className="relative overflow-hidden border border-border-subtle bg-white md:col-span-8">
            <div className="relative aspect-[16/10]">
              <Image
                src={images.heroHome}
                alt="Pharmaceutical manufacturing line"
                fill
                className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>
            <div className="absolute top-8 left-8 flex flex-col gap-2">
              <span className="flex items-center gap-2 bg-primary/90 px-3 py-1 text-[10px] font-bold tracking-widest text-white">
                <span className="h-2 w-2 bg-safety-orange" />
                SS 316L grade
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-6 md:col-span-4">
            <div className="flex h-full flex-col justify-between border border-border-subtle bg-white p-6">
              <div>
                <h3 className="font-display mb-2 text-lg font-semibold text-primary">
                  Hygiene-first design
                </h3>
                <p className="text-xs tracking-wider text-outline uppercase">
                  Built for regulated environments
                </p>
              </div>
              <div className="mt-6 space-y-4">
                <SpecRow label="Hygienic class" value="Class 100" />
                <SpecRow label="Surface finish" value="< 0.4 Ra" />
              </div>
            </div>
            <div className="relative overflow-hidden border border-border-subtle bg-white">
              <div className="relative aspect-square">
                <Image
                  src={images.pharmaDetail}
                  alt="Food processing module"
                  fill
                  className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
                  sizes="33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border-subtle bg-surface-gray py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-12">
            <h2 className="font-display mb-2 text-3xl font-bold text-primary">
              Technical data sheet
            </h2>
            <p className="text-xs tracking-[0.3em] text-outline uppercase">
              Engineering specifications &amp; standards
            </p>
          </div>
          <div className="grid grid-cols-1 border-t border-l border-border-subtle md:grid-cols-3">
            {specs.map((s) => (
              <div
                key={s.label}
                className="border-r border-b border-border-subtle bg-white p-8"
              >
                <Icon name={s.icon} className="mb-4 block text-technical-blue" />
                <h4 className="mb-1 text-sm font-semibold tracking-wide text-outline uppercase">
                  {s.label}
                </h4>
                <p className="font-display text-lg font-semibold text-primary">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center gap-6 md:flex-row">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-3 border-2 border-primary px-8 py-4 font-bold text-primary transition-all hover:bg-primary hover:text-white active:scale-95 md:w-auto"
            >
              <Icon name="mail" />
              Request technical manual
            </Link>
            <p className="max-w-sm text-center text-xs text-outline md:text-left">
              Share your line requirements — our team will respond with
              tailored specifications.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 text-center md:px-6 md:py-24">
        <h3 className="font-display mb-4 text-3xl font-bold text-primary">
          Ready for integration?
        </h3>
        <p className="mx-auto mb-8 max-w-xl text-on-surface-variant">
          Global support for commissioning and maintenance. Reach out for a
          custom technical assessment.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="bg-primary px-8 py-3 font-bold text-white shadow-lg transition-shadow hover:shadow-xl"
          >
            Consult an engineer
          </Link>
          <Link
            href="/confectionery"
            className="border border-border-subtle bg-surface-container px-8 py-3 font-bold text-primary transition-colors hover:bg-surface-container-high"
          >
            Confectionery systems
          </Link>
        </div>
      </section>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border-subtle pb-2">
      <span className="text-sm font-semibold text-on-surface-variant">
        {label}
      </span>
      <span className="text-sm font-bold text-primary">{value}</span>
    </div>
  );
}
