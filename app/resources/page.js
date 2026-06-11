import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import Placeholder from "@/components/Placeholder";
import { WODS, PRODUCTS } from "@/lib/data";

const HOME_WORKOUTS = [
  { tag: "NO EQUIPMENT", title: "The Living-Room 20", body: "20 minutes, bodyweight only — air squats, push-ups, sit-ups, and burpees." },
  { tag: "ONE DUMBBELL", title: "Single-Bell Burner", body: "All you need is one dumbbell and a little floor space for this 4-round grind." },
  { tag: "HOTEL / TRAVEL", title: "Out-of-Town Tune-Up", body: "Stay on track on the road — a quick circuit that fits in any hotel room." },
];

const SUBNAV = [
  { href: "#wods", label: "Past Workouts" },
  { href: "#home", label: "At-Home Workouts" },
  { href: "#nutrition", label: "Nutrition Challenges" },
  { href: "#products", label: "Approved Products" },
];

export default function Resources() {
  return (
    <>
      <Nav active="resources" />

      {/* HEADER */}
      <section className="mx-auto max-w-site px-5 pt-16 sm:px-8 lg:pt-20">
        <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
          MEMBER RESOURCES
        </div>
        <h1 className="mb-4 font-display text-[clamp(40px,7vw,58px)] font-black leading-[1] tracking-[-0.025em] text-ink">
          Everything to keep you going.
        </h1>
        <p className="mb-6 max-w-[560px] text-[18px] leading-relaxed text-muted">
          Catch up on workouts, train from anywhere, jump in a nutrition challenge, and grab the gear
          we actually trust.
        </p>
        <div className="flex flex-wrap gap-2.5">
          {SUBNAV.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="rounded-full border border-line bg-white px-4 py-2.5 font-sans text-[14px] font-semibold text-[#3b3631] hover:border-brand hover:text-brand"
            >
              {s.label}
            </a>
          ))}
        </div>
      </section>

      {/* PAST WORKOUTS */}
      <section id="wods" className="mx-auto max-w-site scroll-mt-24 px-5 pt-16 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-[clamp(28px,4vw,34px)] font-extrabold tracking-[-0.02em] text-ink">
            Recent Workouts (WODs)
          </h2>
          <span className="font-sans text-[14px] italic text-[#a39c94]">
            [ Posted automatically from the daily workout tracker. ]
          </span>
        </div>
        <div className="flex flex-col gap-3.5">
          {WODS.map((w, i) => (
            <div
              key={i}
              className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-line bg-white px-6 py-6 sm:grid-cols-[110px_1fr_auto] sm:gap-6 sm:px-7"
            >
              <div>
                <div className="font-display text-[14px] font-extrabold tracking-[0.03em] text-brand">{w.date}</div>
                <div className="mt-0.5 font-sans text-[13px] font-semibold text-faint">{w.type}</div>
              </div>
              <div>
                <div className="mb-1 font-display text-[17px] font-extrabold text-ink">{w.title}</div>
                <div className="text-[15px] leading-snug text-muted">{w.detail}</div>
              </div>
              <a href="#" className="font-sans text-[14px] font-bold text-brand sm:justify-self-end sm:whitespace-nowrap">
                View &amp; log →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* AT-HOME */}
      <section id="home" className="mx-auto max-w-site scroll-mt-24 px-5 pt-18 sm:px-8" style={{ paddingTop: "4.5rem" }}>
        <h2 className="mb-6 font-display text-[clamp(28px,4vw,34px)] font-extrabold tracking-[-0.02em] text-ink">
          At-Home &amp; Travel Workouts
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_WORKOUTS.map((h) => (
            <div key={h.title} className="overflow-hidden rounded-2xl border border-line bg-white">
              <Placeholder label={`[ ${h.tag.toLowerCase()} ]`} className="h-[150px]" />
              <div className="px-6 pb-6 pt-5">
                <div className="mb-2 font-sans text-[12px] font-bold tracking-[0.05em] text-brand">{h.tag}</div>
                <h3 className="mb-1.5 font-display text-[18px] font-extrabold text-ink">{h.title}</h3>
                <p className="mb-3.5 text-[14px] leading-snug text-muted">{h.body}</p>
                <a href="#" className="font-sans text-[14px] font-bold text-brand">Start workout →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NUTRITION CHALLENGE */}
      <section id="nutrition" className="mx-auto max-w-site scroll-mt-24 px-5 pt-18 sm:px-8" style={{ paddingTop: "4.5rem" }}>
        <h2 className="mb-6 font-display text-[clamp(28px,4vw,34px)] font-extrabold tracking-[-0.02em] text-ink">
          Nutrition Challenges
        </h2>
        <div className="grid grid-cols-1 items-center gap-9 overflow-hidden rounded-[18px] bg-ink px-7 py-11 sm:px-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/15 px-3.5 py-1.5 font-sans text-[12px] font-bold tracking-[0.05em] text-[#FCAE8E]">
              <span className="h-2 w-2 rounded-full bg-brand" />
              NOW ENROLLING
            </div>
            <h3 className="mb-3 font-display text-[clamp(28px,4vw,34px)] font-black leading-[1.05] tracking-[-0.02em] text-white">
              The Summer Reset
            </h3>
            <p className="mb-5 max-w-[440px] text-[16px] leading-relaxed text-white/80">
              A 6-week, habit-based challenge: simple daily targets, weekly coach check-ins, and a
              private group to keep you accountable. Whole foods, real progress, no starving.
            </p>
            <div className="mb-6 flex flex-wrap gap-6">
              {[
                { big: "6 wks", small: "Starts July 7" },
                { big: "Weekly", small: "Coach check-ins" },
                { big: "Free", small: "For members" },
              ].map((s) => (
                <div key={s.small}>
                  <div className="font-display text-[24px] font-black text-white">{s.big}</div>
                  <div className="text-[13px] text-white/55">{s.small}</div>
                </div>
              ))}
            </div>
            <BookButton className="rounded-lg bg-white px-7 py-3.5 font-display text-[14px] font-bold uppercase tracking-wider text-ink hover:bg-brand hover:text-white">
              Join the challenge
            </BookButton>
          </div>
          <div className="h-[220px] overflow-hidden rounded-2xl sm:h-[260px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/group-circle.webp" alt="Challenge group" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="mt-4 font-sans text-[14px] text-faint">
          Past challenges: <span className="text-[#3b3631]">Whole-Food 30 · New Year Kickstart · Hydration Habit</span> —{" "}
          <a href="#" className="font-semibold text-brand">see the archive →</a>
        </div>
      </section>

      {/* APPROVED PRODUCTS */}
      <section id="products" className="mx-auto max-w-site scroll-mt-24 px-5 pt-18 sm:px-8" style={{ paddingTop: "4.5rem" }}>
        <div className="mb-6">
          <h2 className="mb-2 font-display text-[clamp(28px,4vw,34px)] font-extrabold tracking-[-0.02em] text-ink">
            Coach-Approved Products
          </h2>
          <p className="max-w-[560px] text-[16px] text-muted">
            The proteins, supplements, and gear we actually use and recommend.{" "}
            <span className="italic text-[#a39c94]">[ Links go to your store or affiliate partners. ]</span>
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <div key={p.name} className="overflow-hidden rounded-2xl border border-line bg-white">
              <Placeholder label="[ product ]" className="h-[140px]" />
              <div className="px-5 pb-5 pt-4">
                <div className="mb-1.5 font-sans text-[11px] font-bold tracking-[0.06em] text-brand">{p.cat}</div>
                <h3 className="mb-1.5 font-display text-[16px] font-extrabold leading-tight text-ink">{p.name}</h3>
                <p className="mb-3.5 text-[13px] leading-snug text-faint">{p.note}</p>
                <a
                  href="#"
                  className="inline-block rounded-md border border-[#ddd6cf] bg-cream px-4 py-2 font-display text-[12px] font-bold uppercase tracking-wider text-ink hover:border-brand hover:text-brand"
                >
                  Shop
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
