import Link from "next/link";
import Logo from "./Logo";
import BookButton from "./BookButton";
import { CONTACT } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink">
      <div className="mx-auto max-w-site px-5 pb-9 pt-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-11 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo wordmark="#ffffff" sub="rgba(255,255,255,0.5)" className="mb-4" />
            <p className="mb-4 max-w-[280px] text-[14px] leading-relaxed text-white/55">
              A friendly group-class gym on Florida&apos;s Gulf Coast. All levels, all welcome.
            </p>
            <div className="flex gap-2.5">
              <a
                href={CONTACT.facebook}
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-display text-[15px] font-extrabold text-white transition-colors hover:bg-brand"
              >
                f
              </a>
              <a
                href={CONTACT.instagram}
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-display text-[13px] font-extrabold text-white transition-colors hover:bg-brand"
              >
                IG
              </a>
            </div>
          </div>

          <div>
            <div className="mb-4 font-display text-[13px] font-extrabold tracking-[0.1em] text-white">
              EXPLORE
            </div>
            <div className="flex flex-col gap-2.5">
              <Link href="/pricing" className="text-[14px] text-white/60 hover:text-brand">Pricing</Link>
              <Link href="/schedule" className="text-[14px] text-white/60 hover:text-brand">Schedule</Link>
              <Link href="/resources" className="text-[14px] text-white/60 hover:text-brand">Resources</Link>
              <Link href="/#about" className="text-[14px] text-white/60 hover:text-brand">About</Link>
            </div>
          </div>

          <div>
            <div className="mb-4 font-display text-[13px] font-extrabold tracking-[0.1em] text-white">
              VISIT
            </div>
            <div className="text-[14px] leading-7 text-white/60">
              {CONTACT.addressLine1}
              <br />
              {CONTACT.addressLine2}
            </div>
          </div>

          <div>
            <div className="mb-4 font-display text-[13px] font-extrabold tracking-[0.1em] text-white">
              HOURS
            </div>
            <div className="text-[14px] leading-7 text-white/60">
              {CONTACT.hours.map((h) => (
                <div key={h.day}>
                  <span className="text-white/80">{h.day}</span> · {h.time}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
          <div className="text-[13px] text-white/40">
            © {new Date().getFullYear()} Uprising Nutrition &amp; Training. All rights reserved.
          </div>
          <BookButton className="rounded-md bg-brand px-4 py-2.5 font-display text-[12px] font-bold uppercase tracking-wider text-white hover:bg-brand-dark">
            Free First Workout
          </BookButton>
        </div>
      </div>
    </footer>
  );
}
