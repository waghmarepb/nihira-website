import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import { productNavItems, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-surface-container-highest">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-16 md:grid-cols-4 md:px-6 md:gap-6">
        <div>
          <div className="mb-6">
            <Logo variant="footer" />
          </div>
          <p className="text-sm text-on-surface-variant">
            {siteConfig.description}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-display text-sm font-bold text-primary uppercase tracking-wide">
            Company
          </h4>
          <Link
            href="/about"
            className="text-sm text-on-surface-variant transition-colors hover:text-technical-blue"
          >
            About us
          </Link>
          {productNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-on-surface-variant transition-colors hover:text-technical-blue"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-display text-sm font-bold text-primary uppercase tracking-wide">
            Contact
          </h4>
          <Link
            href="/contact"
            className="text-sm text-on-surface-variant transition-colors hover:text-technical-blue"
          >
            Get a quote
          </Link>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-on-surface-variant transition-colors hover:text-technical-blue"
          >
            WhatsApp
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-display text-sm font-bold text-primary uppercase tracking-wide">
            Reach us
          </h4>
          <div className="flex items-start gap-2 text-sm text-on-surface-variant">
            <Icon name="location_on" className="shrink-0 text-base" />
            <span>
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.line2}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
            <Icon name="mail" className="shrink-0 text-base" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-technical-blue"
            >
              {siteConfig.email}
            </a>
          </div>
          {siteConfig.phones.map((phone) => (
            <div
              key={phone.href}
              className="flex items-center gap-2 text-sm text-on-surface-variant"
            >
              <Icon name="call" className="shrink-0 text-base" />
              <a href={phone.href} className="hover:text-technical-blue">
                {phone.display}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-border-subtle px-4 py-6 text-xs text-on-surface-variant md:flex-row md:px-6">
        <span>
          © {year} {siteConfig.legalName}. All rights reserved.
        </span>
        <div className="flex gap-6">
          <Link href="/contact" className="hover:text-technical-blue">
            Privacy & inquiries
          </Link>
        </div>
      </div>
    </footer>
  );
}
