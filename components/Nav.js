"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { useModal } from "./Providers";
import { NAV_LINKS } from "@/lib/data";

export default function Nav({ active = "home" }) {
  const { open } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" aria-label="Uprising home">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className={
                active === l.key
                  ? "font-sans text-sm font-bold tracking-wide text-brand"
                  : "font-sans text-sm font-semibold tracking-wide text-[#3b3631] transition-colors hover:text-brand"
              }
            >
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={open}
            className="rounded-md bg-brand px-5 py-3 font-display text-[13px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark"
          >
            Free First Workout
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-line lg:hidden"
        >
          <div className="flex flex-col gap-[5px]">
            <span className="block h-[2px] w-5 bg-ink" />
            <span className="block h-[2px] w-5 bg-ink" />
            <span className="block h-[2px] w-5 bg-ink" />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-cream px-5 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={
                  "border-b border-line py-3.5 font-sans text-[15px] " +
                  (active === l.key ? "font-bold text-brand" : "font-semibold text-[#3b3631]")
                }
              >
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                open();
              }}
              className="mt-4 rounded-md bg-brand px-5 py-3.5 font-display text-[14px] font-bold uppercase tracking-wider text-white"
            >
              Free First Workout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
