'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/shared/logo";
import Monogram from "@/components/shared/monogram";
import { useCart } from "@/lib/cart/use-cart";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Shop", href: "/shop" },
  { label: "Diffusers", href: "/shop?category=diffuser" },
  { label: "Fragrance Oils", href: "/shop?category=oil" },
  { label: "Journal", href: "/journal" },
  { label: "For Architects", href: "/for-architects" },
];

const SECONDARY_NAV = [
  { label: "Subscribe & Save", href: "/subscriptions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.5 5.5h11l-1 9.5h-9l-1-9.5z" />
      <path d="M6.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5" />
    </svg>
  );
}

function Hamburger() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden>
      <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function SiteHeader() {
  const { count } = useCart();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const handle = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener("change", handle);
    return () => media.removeEventListener("change", handle);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [drawerOpen]);

  const transition = reducedMotion ? "" : "transition-all duration-300 ease-out";

  return (
    <header
      className={cn(
        // Flush full-width header, stuck to the top.
        // Light tint + heavy blur = iOS 26 style frosted panel.
        // Charcoal chrome inside for full legibility on light glass.
        "sticky top-0 z-40 bg-white border-b border-line-soft",
        transition,
      )}
    >
      <div className="mx-auto max-w-[1520px] flex items-center justify-between gap-6 px-5 md:px-8 lg:px-10 py-2.5 md:py-3">
        {/* LEFT — Logo (charcoal on light glass) */}
        <Link
          href="/"
          aria-label="Quint Home — Home"
          className="block text-charcoal hover:text-clay transition-colors shrink-0"
        >
          <Logo variant="dark" width={86} />
        </Link>

        {/* CENTRE — primary nav (desktop) */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-[11px] tracking-[0.18em] uppercase text-charcoal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-clay transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT — cart + (mobile) hamburger */}
        <div className="flex items-center gap-5 shrink-0">
          <Link
            href="/cart"
            aria-label={count > 0 ? `Cart (${count} items)` : "Cart"}
            className="relative inline-flex items-center text-charcoal hover:text-clay transition-colors"
          >
            <CartIcon />
            {count > 0 ? (
              <span
                aria-hidden="true"
                className="ml-1 inline-block text-[11px] tracking-[0.04em] text-clay leading-none"
              >
                {count}
              </span>
            ) : null}
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="md:hidden text-charcoal hover:text-clay transition-colors"
          >
            <Hamburger />
          </button>
        </div>
      </div>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        closeButtonRef={closeButtonRef}
      />
    </header>
  );
}

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
};

function MobileDrawer({ open, onClose, closeButtonRef }: MobileDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={onClose}
        className={`md:hidden fixed inset-0 z-40 bg-void/50 transition-opacity duration-300 ease-out ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer — floating rounded glass card */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`md:hidden fixed inset-0 z-50 bg-ivory text-charcoal transform-gpu transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto text-ivory">
          {/* Drawer head — logo + close */}
          <div className="flex items-center justify-between border-b border-ivory/15 px-6 py-5">
            <Link
              href="/"
              aria-label="Quint Home — Home"
              className="block text-ivory hover:text-clay transition-colors"
            >
              <Logo variant="light" width={84} />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="text-ivory hover:text-clay transition-colors -mr-2 p-2"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>

          {/* Primary nav */}
          <nav className="px-6 pt-2">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block border-b border-ivory/12 py-5 font-display text-[22px] hover:text-clay transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Secondary nav */}
          <nav className="px-6 pt-8">
            <ul className="space-y-4 text-[11px] tracking-[0.18em] uppercase text-ivory/75">
              {SECONDARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ivory transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer block */}
          <div className="mt-auto px-6 pb-10 pt-12">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="font-display text-[22px] italic">Air, Elevated.</p>
                <ul className="mt-6 flex gap-6 text-[11px] tracking-[0.18em] uppercase text-ivory/60">
                  <li>
                    <Link href="https://wa.me/919819345550" className="hover:text-ivory transition-colors">
                      WhatsApp
                    </Link>
                  </li>
                  <li>
                    <Link href="https://instagram.com/quinthome" className="hover:text-ivory transition-colors">
                      Instagram
                    </Link>
                  </li>
                  <li>
                    <Link href="mailto:semilr@hotmail.com" className="hover:text-ivory transition-colors">
                      Email
                    </Link>
                  </li>
                </ul>
              </div>
              <Monogram variant="light" width={32} className="opacity-70" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
