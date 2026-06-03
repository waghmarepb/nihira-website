"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import {
  isProductPath,
  mainNavItems,
  productNavItems,
} from "@/lib/site";

const navLinkClass = (active: boolean) =>
  `text-sm font-semibold tracking-wide uppercase transition-colors ${
    active
      ? "border-b-2 border-technical-blue pb-1 text-technical-blue"
      : "text-on-surface-variant hover:text-technical-blue"
  }`;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsActive = isProductPath(pathname);

  function openMobileMenu() {
    setOpen(true);
    if (isProductPath(pathname)) setProductsOpen(true);
  }

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-border-subtle bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Logo priority onNavigate={() => setOpen(false)} />

          <nav className="hidden items-center gap-8 md:flex">
            {mainNavItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={navLinkClass(active)}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="group/products relative">
              <button
                type="button"
                className={`inline-flex items-center gap-1 ${navLinkClass(productsActive)}`}
                aria-expanded={productsActive}
                aria-haspopup="true"
              >
                Products
                <Icon
                  name="expand_more"
                  className="text-lg transition-transform group-hover/products:rotate-180"
                />
              </button>

              <div className="pointer-events-none invisible absolute top-full left-0 pt-3 opacity-0 transition-all duration-200 group-hover/products:pointer-events-auto group-hover/products:visible group-hover/products:opacity-100 group-focus-within/products:pointer-events-auto group-focus-within/products:visible group-focus-within/products:opacity-100">
                <div className="min-w-[280px] border border-border-subtle bg-white py-2 shadow-lg">
                  {productNavItems.map((item) => {
                    const active = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block px-5 py-3 transition-colors hover:bg-surface-gray ${
                          active ? "bg-surface-gray" : ""
                        }`}
                      >
                        <span
                          className={`font-display block text-sm font-semibold uppercase ${
                            active ? "text-technical-blue" : "text-primary"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 block text-xs text-on-surface-variant normal-case">
                          {item.description}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="bg-primary px-6 py-3 text-sm font-bold text-on-primary transition-all hover:bg-primary/90 active:scale-95"
            >
              Get Quote
            </Link>
          </nav>

          <button
            type="button"
            className="text-primary md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => (open ? setOpen(false) : openMobileMenu())}
          >
            <Icon name={open ? "close" : "menu"} className="text-3xl" />
          </button>
        </div>
      </header>

      {open ? (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          aria-hidden
          onClick={() => setOpen(false)}
        />
      ) : null}

      <nav
        className={`fixed top-20 left-0 z-50 h-[calc(100dvh-5rem)] w-72 overflow-y-auto border-r border-border-subtle bg-inverse-surface p-6 transition-transform md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-2">
          {mainNavItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-2 font-display text-sm font-semibold tracking-wide text-inverse-on-surface uppercase hover:text-technical-blue"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}

          <li>
            <button
              type="button"
              className="flex w-full items-center justify-between py-2 font-display text-sm font-semibold tracking-wide text-inverse-on-surface uppercase hover:text-technical-blue"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen(!productsOpen)}
            >
              Products
              <Icon
                name="expand_more"
                className={`text-lg transition-transform ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {productsOpen ? (
              <ul className="mt-1 ml-3 flex flex-col gap-1 border-l border-white/20 pl-4">
                {productNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-2 text-sm font-medium text-inverse-on-surface/90 hover:text-technical-blue"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>

          <li>
            <Link
              href="/contact"
              className="mt-4 inline-block bg-safety-orange px-6 py-3 text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Get Quote
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
