/** Client logos from nihira.in/img/clients/ */
export const clientLogos = Array.from({ length: 20 }, (_, i) => ({
  src: `/clients/${i + 1}.png`,
  alt: `Nihira client ${i + 1}`,
}));
