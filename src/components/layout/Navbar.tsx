"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close drawer automatically on route navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background scroll & support Escape when mobile drawer is open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FDFBF7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-h-[44px] items-center gap-3 focus:outline-none"
          onClick={() => setOpen(false)}
        >
          <img
            src={PROFILE.avatarImage}
            alt={PROFILE.name}
            className="h-10 w-10 rounded-xl border border-amber-300/70 bg-[#0F2744] object-cover object-top shadow-sm transition group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-[#0F2744]">
              {PROFILE.name}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-wider text-amber-700 sm:block">
              Author · Innovator
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#0F2744] text-white shadow-sm"
                    : "text-[#0F2744]/80 hover:bg-amber-100/70 hover:text-[#0F2744]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden min-h-[40px] items-center justify-center rounded-full bg-[#0F2744] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1a3c66] sm:inline-flex"
          >
            Invite Viraj
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E6DDD0] bg-white p-2 text-[#0F2744] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain border-t border-[#E6DDD0] bg-[#FDFBF7] px-4 pb-6 pt-3 shadow-xl lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#0F2744] text-white"
                      : "text-[#0F2744] hover:bg-amber-100/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F2744] px-4 py-2.5 text-sm font-bold text-white"
            >
              Invite Viraj
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
