import Image from "next/image";
import { clientLogos } from "@/lib/clients";

export function ClientLogos() {
  const track = [...clientLogos, ...clientLogos];

  return (
    <section
      className="border-y border-border-subtle bg-white py-12 md:py-16"
      aria-labelledby="clients-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 text-center md:mb-10">
          <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-safety-orange uppercase">
            Trusted worldwide
          </p>
          <h2
            id="clients-heading"
            className="font-display text-2xl font-bold text-primary md:text-3xl"
          >
            Our clients
          </h2>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 md:hidden md:px-6">
        {clientLogos.map((client) => (
          <ClientLogoItem key={client.src} client={client} />
        ))}
      </div>

      <div className="relative hidden overflow-hidden md:block">
        <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

        <div className="flex w-max animate-client-marquee gap-14 px-6">
          {track.map((client, index) => (
            <ClientLogoItem
              key={`${client.src}-${index}`}
              client={client}
              className="w-44"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientLogoItem({
  client,
  className = "",
}: {
  client: { src: string; alt: string };
  className?: string;
}) {
  return (
    <div
      className={`flex h-16 shrink-0 items-center justify-center grayscale transition-all duration-300 hover:grayscale-0 md:h-20 ${className}`}
    >
      <Image
        src={client.src}
        alt={client.alt}
        width={176}
        height={80}
        className="max-h-14 w-auto object-contain md:max-h-16"
      />
    </div>
  );
}
