import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import ScheduleTabs from "@/components/ScheduleTabs";
import { PLANS, REVIEWS } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav active="home" />

      {/* HERO */}
      <section className="mx-auto grid max-w-site grid-cols-1 items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.04fr_1fr] lg:gap-12 lg:pb-20 lg:pt-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-[#3b3631]">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            Group fitness on Florida&apos;s Gulf Coast
          </div>
          <h1 className="font-display text-[clamp(48px,9vw,76px)] font-black leading-[0.98] tracking-[-0.022em] text-ink">
            Train hard.
            <br />
            Feel at{" "}
            <span className="relative whitespace-nowrap">
              home
              <span className="absolute bottom-1.5 left-0 right-0 -z-10 h-[11px] rounded-sm bg-brand/85" />
            </span>
            .
          </h1>
          <p className="mb-8 mt-6 max-w-[460px] text-[18px] leading-relaxed text-muted sm:text-[19px]">
            Coach-led group classes that meet you exactly where you are — whether it&apos;s day one
            or rep ten-thousand. Real coaching, real community, no intimidation.
          </p>
          <div className="mb-5 flex flex-wrap items-center gap-5">
            <BookButton className="rounded-md bg-brand px-7 py-4 font-display text-[15px] font-bold uppercase tracking-wider text-white hover:bg-brand-dark">
              Claim Your Free First Workout
            </BookButton>
            <Link
              href="/schedule"
              className="border-b-2 border-brand pb-0.5 font-sans text-[15px] font-bold text-ink"
            >
              See class schedule →
            </Link>
          </div>
          <div className="text-[14px] font-medium text-faint">
            No commitment · all levels welcome · you actually train
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[380px] overflow-hidden rounded-2xl shadow-2xl sm:h-[480px] lg:h-[560px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hero-entrance.webp"
              alt="Members outside Uprising Nutrition & Training"
              className="h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <div className="absolute -left-3 bottom-6 flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 shadow-xl sm:-left-4">
            <span className="font-display text-[32px] font-black leading-none text-brand">★</span>
            <div className="leading-tight">
              <div className="font-display text-[15px] font-extrabold text-ink">All levels welcome</div>
              <div className="text-[13px] font-medium text-faint">No pressure, ever.</div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-site grid-cols-1 sm:grid-cols-3">
          {[
            { t: "Coach-led group classes", s: "Every rep, scaled to you.", shape: "rounded-[3px]" },
            { t: "Nutrition coaching", s: "Habits that actually stick.", shape: "rounded-full" },
            { t: "A real community", s: "The reason people stay.", shape: "rotate-45" },
          ].map((v, i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-line px-6 py-7 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-8"
            >
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[9px] bg-[#FBEDE6]">
                <div className={`h-4 w-4 bg-brand ${v.shape}`} />
              </div>
              <div>
                <div className="font-display text-[15px] font-extrabold text-ink">{v.t}</div>
                <div className="text-[14px] text-faint">{v.s}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="mx-auto max-w-site px-5 pb-8 pt-20 sm:px-8 lg:pt-24">
        <div className="mb-10 max-w-[620px]">
          <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
            WHAT WE DO
          </div>
          <h2 className="font-display text-[clamp(32px,5vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            Three ways to train with us.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { img: "/assets/group-big.webp", pos: "object-center", title: "Group CrossFit", body: "Constantly varied, coach-led workouts in a 60-minute class. Every movement scales — beginners and competitors train side by side.", link: "/schedule", cta: "See the schedule →" },
            { img: "/assets/facility-rowers.webp", pos: "object-center", title: "Nutrition Coaching", body: "One-on-one guidance and seasonal challenges built around real food and habits you can keep — not crash diets.", link: "/resources", cta: "Current challenges →" },
            { img: "/assets/group-circle.webp", pos: "object-[50%_40%]", title: "Open Gym & Drop-Ins", body: "Traveling through town or want to train on your own time? Drop in for a class or use open-gym hours anytime.", link: "/pricing", cta: "Drop-in pricing →" },
          ].map((p) => (
            <div key={p.title} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="h-[210px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.title} className={`h-full w-full object-cover ${p.pos}`} />
              </div>
              <div className="px-6 pb-7 pt-6">
                <h3 className="mb-2 font-display text-[21px] font-extrabold text-ink">{p.title}</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-muted">{p.body}</p>
                <Link href={p.link} className="font-sans text-[14px] font-bold text-brand">
                  {p.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FREE FIRST WORKOUT BAND */}
      <section className="mx-auto max-w-site px-5 pt-14 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-7 overflow-hidden rounded-[18px] bg-brand px-8 py-12 sm:px-12 lg:grid-cols-[1.3fr_auto]">
          <div>
            <div className="mb-3 font-display text-[13px] font-bold tracking-[0.18em] text-white/80">
              START HERE
            </div>
            <h2 className="mb-3 font-display text-[clamp(30px,5vw,40px)] font-black leading-[1.02] tracking-[-0.02em] text-white">
              Your first workout is on us.
            </h2>
            <p className="max-w-[540px] text-[17px] leading-relaxed text-white/90">
              Come in, meet a coach, and actually train with the group — no sales pitch, no
              pressure. Just see if Uprising is your kind of place.
            </p>
          </div>
          <BookButton className="justify-self-start whitespace-nowrap rounded-lg bg-white px-8 py-5 font-display text-[16px] font-extrabold uppercase tracking-wider text-brand hover:bg-ink hover:text-white lg:justify-self-end">
            Claim My Free Workout
          </BookButton>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="mx-auto max-w-site px-5 pb-8 pt-20 sm:px-8 lg:pt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[600px]">
            <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
              MEMBERSHIP
            </div>
            <h2 className="font-display text-[clamp(32px,5vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
              Simple pricing. No contracts.
            </h2>
          </div>
          <Link href="/pricing" className="border-b-2 border-brand pb-0.5 font-sans text-[15px] font-bold text-ink">
            Full pricing &amp; checkout →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={
                "rounded-2xl border p-8 " +
                (plan.popular
                  ? "relative border-ink bg-ink shadow-2xl"
                  : "border-line bg-white")
              }
            >
              {plan.popular && (
                <div className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white">
                  Most popular
                </div>
              )}
              <div className={"font-display text-[18px] font-extrabold " + (plan.popular ? "text-white" : "text-ink")}>
                {plan.name}
              </div>
              <div className={"mb-5 text-[14px] " + (plan.popular ? "text-white/60" : "text-faint")}>
                {plan.blurb}
              </div>
              <div className="mb-5 flex items-baseline gap-1">
                <span className={"font-display text-[46px] font-black tracking-[-0.02em] " + (plan.popular ? "text-white" : "text-ink")}>
                  {plan.price}
                </span>
                <span className={"text-[15px] font-semibold " + (plan.popular ? "text-white/60" : "text-faint")}>
                  {plan.cadence}
                </span>
              </div>
              <div className="mb-6 flex flex-col gap-3">
                {plan.features.slice(0, 3).map((f) => (
                  <div key={f} className={"flex items-center gap-2.5 text-[15px] " + (plan.popular ? "text-white/90" : "text-[#3b3631]")}>
                    <span className="font-extrabold text-brand">✓</span>
                    {f}
                  </div>
                ))}
              </div>
              <Link
                href="/pricing"
                className={
                  "block rounded-lg py-3.5 text-center font-display text-[14px] font-bold uppercase tracking-wider " +
                  (plan.popular
                    ? "bg-brand text-white hover:bg-brand-dark"
                    : "border border-[#ddd6cf] bg-cream text-ink hover:border-brand hover:text-brand")
                }
              >
                {plan.popular ? "Choose plan" : plan.cta === "Pay drop-in" ? "Pay drop-in" : "Choose plan"}
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-center font-sans text-[13px] text-faint">
          <span className="inline-block h-[14px] w-[14px] rounded-[3px] bg-stripe" />
          Secure checkout powered by Stripe
        </div>
      </section>

      {/* SCHEDULE PREVIEW */}
      <section className="mt-20 border-y border-line bg-white">
        <div className="mx-auto grid max-w-site grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
              CLASS SCHEDULE
            </div>
            <h2 className="mb-4 font-display text-[clamp(32px,5vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
              There&apos;s a class for your life.
            </h2>
            <p className="mb-6 max-w-[420px] text-[17px] leading-relaxed text-muted">
              Early mornings before work, midday, and evenings — six days a week. Tap a day to peek,
              or see the full live calendar.
            </p>
            <Link
              href="/schedule"
              className="inline-block rounded-lg bg-ink px-6 py-3.5 font-display text-[14px] font-bold uppercase tracking-wider text-white hover:bg-brand"
            >
              View full schedule
            </Link>
          </div>
          <ScheduleTabs />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-site px-5 pb-10 pt-20 sm:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="grid grid-cols-[1.2fr_1fr] grid-rows-2 gap-3.5">
            <div className="row-span-2 overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/owners.webp" alt="Uprising coaches" className="h-full w-full object-cover" />
            </div>
            <div className="h-[120px] overflow-hidden rounded-2xl sm:h-[170px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/coach-portrait.webp" alt="Coach Jezza" className="h-full w-full object-cover object-[50%_25%]" />
            </div>
            <div className="h-[120px] overflow-hidden rounded-2xl sm:h-[170px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/group-circle.webp" alt="Members" className="h-full w-full object-cover" />
            </div>
          </div>
          <div>
            <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
              WHO WE ARE
            </div>
            <h2 className="mb-4 font-display text-[clamp(32px,5vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
              Coaches who actually know your name.
            </h2>
            <p className="mb-4 text-[17px] leading-relaxed text-muted">
              Uprising is a small-town gym with a big heart. Led by Coach Jezza and a team that
              genuinely cares, we built a place where the retiree, the firefighter, the busy mom, and
              the weekend competitor all push each other — and have a great time doing it.
            </p>
            <p className="mb-6 text-[15px] italic leading-relaxed text-faint">
              [ Replace with the real Uprising story &amp; coach bios. ]
            </p>
            <Link href="/#about" className="border-b-2 border-brand pb-0.5 font-sans text-[15px] font-bold text-ink">
              Meet the team →
            </Link>
          </div>
        </div>
      </section>

      {/* RESOURCES TEASER */}
      <section className="mx-auto max-w-site px-5 pb-8 pt-14 sm:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[600px]">
            <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
              MEMBER RESOURCES
            </div>
            <h2 className="font-display text-[clamp(32px,5vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
              Everything to keep you going.
            </h2>
          </div>
          <Link href="/resources" className="border-b-2 border-brand pb-0.5 font-sans text-[15px] font-bold text-ink">
            Open resources →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Past Workouts", s: "Missed a day? Catch up on recent WODs.", shape: "rounded-[3px] h-[15px] w-[15px]" },
            { t: "At-Home Workouts", s: "Traveling or stuck home? Train anywhere.", shape: "rounded-full h-[15px] w-[15px]" },
            { t: "Nutrition Challenges", s: "Join the current challenge and track wins.", shape: "rotate-45 h-[15px] w-[15px]" },
            { t: "Approved Products", s: "The proteins & gear we actually recommend.", shape: "rounded-[3px] h-[6px] w-[15px]" },
          ].map((r) => (
            <Link
              key={r.t}
              href="/resources"
              className="block rounded-2xl border border-line bg-white p-6 hover:border-brand"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[9px] bg-[#FBEDE6]">
                <div className={`bg-brand ${r.shape}`} />
              </div>
              <h3 className="mb-1.5 font-display text-[17px] font-extrabold text-ink">{r.t}</h3>
              <p className="text-[14px] leading-snug text-faint">{r.s}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-site px-5 pb-10 pt-20 sm:px-8">
        <div className="mb-11 text-center">
          <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
            FROM OUR MEMBERS
          </div>
          <h2 className="font-display text-[clamp(32px,5vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            The reviews say it best.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <div key={r.name} className="rounded-2xl border border-line bg-white p-7">
              <div className="mb-4 text-[18px] tracking-[3px] text-brand">★★★★★</div>
              <p className="mb-5 text-[16px] leading-relaxed text-[#3b3631]">&ldquo;{r.text}&rdquo;</p>
              <div className="font-display text-[14px] font-extrabold tracking-wider text-ink">{r.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-site px-5 pt-10 sm:px-8">
        <div className="relative overflow-hidden rounded-[18px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/group-big.webp" alt="Uprising community" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/40" />
          <div className="relative max-w-[620px] px-7 py-14 sm:px-14">
            <h2 className="mb-3 font-display text-[clamp(26px,4vw,34px)] font-extrabold leading-tight tracking-[-0.02em] text-white">
              Stay in the loop.
            </h2>
            <p className="mb-6 text-[16px] leading-relaxed text-white/85">
              Get the latest Uprising news, events, and member specials — straight to your inbox.
            </p>
            <div className="flex flex-wrap gap-3">
              <input
                type="email"
                placeholder="Email address"
                className="min-w-[240px] flex-1 rounded-lg px-4 py-3.5 text-[15px] outline-none"
              />
              <button
                type="button"
                className="rounded-lg bg-brand px-7 py-3.5 font-display text-[14px] font-bold uppercase tracking-wider text-white hover:bg-brand-dark"
              >
                Sign Me Up
              </button>
            </div>
            <p className="mt-3 text-[12px] text-white/50">
              [ Connect this form to your email tool when ready. ]
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
