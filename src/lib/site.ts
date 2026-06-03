export const siteConfig = {
  name: "Nihira Food Engineering",
  legalName: "Nihira Food Engineering LLP",
  tagline:
    "We don't just supply machines — we provide solutions to our customers.",
  description:
    "Precision-grade food and pharma processing machinery. Food & pharma systems and confectionery manufacturing lines from Pune, India.",
  url: "https://nihira.in",
  email: "sales@nihira.in",
  phones: [
    { label: "Sales", href: "tel:+919767514222", display: "+91 97675 14222" },
    { label: "Office", href: "tel:+912066350099", display: "+91 20 66350099" },
  ],
  address: {
    line1: "Plot No. 185, Sector 07, PCNTDA, Bhosari",
    line2: "Pune 411026, Maharashtra, India",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.4747231815695!2d73.83600591489454!3d18.642681487338045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b874c54fce05%3A0x60faa13413d29464!2sNihira+Food+Engineering+LLP!5e0!3m2!1sen!2sin!4v1537604618998",
  },
  whatsapp: "https://wa.me/919767514222",
} as const;

export const mainNavItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
] as const;

export const productNavItems = [
  {
    href: "/food-pharma",
    label: "Food & Pharma",
    description: "Hygiene-critical processing & packaging systems",
  },
  {
    href: "/confectionery",
    label: "Confectionery",
    description: "Candy lines, depositors & high-speed wrapping",
  },
] as const;

export function isProductPath(pathname: string) {
  return productNavItems.some((item) => pathname.startsWith(item.href));
}
