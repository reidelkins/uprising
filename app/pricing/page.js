import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import { PLANS, STRIPE_LINKS } from "@/lib/data";

const FAQS = [
  {
    q: "Am I locked into a contract?",
    a: "Never. All memberships are month-to-month. Pause or cancel anytime from your account.",
  },
  {
    q: "I've never done CrossFit. Will I be lost?",
    a: "Not at all. Every workout scales to your level, and a coach walks you through everything. Most members start exactly where you are.",
  },
  {
    q: "Do you offer family or student rates?",
    a: "Yes — reach out and we'll sort out a household or student discount. [ confirm exact rates ]",
  },
  {
    q: "What should I bring to my first class?",
    a: "Just water, athletic shoes, and a willingness to try. We provide all the equipment.",
  },
];

export default function Pricing() {
  return (
    <>
      <Nav active="pricing" />

      <section className="mx-auto max-w-site px-5 pb-2 pt-16 text-center sm:px-8 lg:pt-20">
        <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
          MEMBERSHIP
        </div>
        <h1 className="mb-4 font-display text-[clamp(40px,7vw,60px)] font-black leading-[1] tracking-[-0.025em] text-ink">
          Simple pricing.
          <br />
          No contracts, ever.
        </h1>
        <p className="mx-auto max-w-[520px] text-[18px] leading-relaxed text-muted sm:text-[19px]">
          Month-to-month memberships you can pause or cancel anytime. Not sure yet? Start with a free
          first workout.
        </p>
      </section>

      {/* PLANS */}
      <section className="mx-auto max-w-[1100px] px-5 pb-5 pt-12 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
          {PLANS.map((plan) => {
            const href = STRIPE_LINKS[plan.key] || "#";
            const external = href.startsWith("http");
            return (
              <div
                key={plan.key}
                className={
                  "rounded-[18px] border p-8 sm:p-9 " +
                  (plan.popular ? "relative border-ink bg-ink shadow-2xl" : "border-line bg-white")
                }
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-8 rounded-full bg-brand px-3.5 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white">
                    Most popular
                  </div>
                )}
                <div className={"font-display text-[20px] font-extrabold " + (plan.popular ? "text-white" : "text-ink")}>
                  {plan.name}
                </div>
                <div className={"mb-6 text-[14px] " + (plan.popular ? "text-white/60" : "text-faint")}>
                  {plan.blurb}
                </div>
                <div className="mb-1.5 flex items-baseline gap-1.5">
                  <span className={"font-display text-[52px] font-black leading-none tracking-[-0.02em] " + (plan.popular ? "text-white" : "text-ink")}>
                    {plan.price}
                  </span>
                  <span className={"text-[16px] font-semibold " + (plan.popular ? "text-white/60" : "text-faint")}>
                    {plan.cadence}
                  </span>
                </div>
                <div className={"mb-7 text-[13px] " + (plan.popular ? "text-white/45" : "text-[#a39c94]")}>
                  {plan.note}
                </div>
                <div className="mb-8 flex flex-col gap-3.5">
                  {plan.features.map((f) => (
                    <div key={f} className={"flex items-start gap-2.5 text-[15px] " + (plan.popular ? "text-white/90" : "text-[#3b3631]")}>
                      <span className="font-extrabold text-brand">✓</span>
                      {f}
                    </div>
                  ))}
                </div>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={
                    "block rounded-lg py-4 text-center font-display text-[14px] font-bold uppercase tracking-wider " +
                    (plan.popular
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "border border-[#ddd6cf] bg-cream text-ink hover:border-brand hover:text-brand")
                  }
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
        <div className="mt-7 flex items-center justify-center gap-2 text-center font-sans text-[13px] text-faint">
          <span className="inline-block h-[14px] w-[14px] rounded-[3px] bg-stripe" />
          Secure checkout powered by Stripe · cards, Apple&nbsp;Pay &amp; Google&nbsp;Pay
        </div>
      </section>

      {/* FREE WORKOUT STRIP */}
      <section className="mx-auto max-w-[1100px] px-5 pt-12 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-white px-7 py-8 sm:px-9">
          <div>
            <div className="mb-1.5 font-display text-[22px] font-extrabold text-ink">
              Not ready to commit? Totally fine.
            </div>
            <div className="text-[16px] text-muted">
              Come try a real class first — it&apos;s free, and you&apos;ll actually train.
            </div>
          </div>
          <BookButton className="whitespace-nowrap rounded-lg bg-brand px-7 py-4 font-display text-[14px] font-bold uppercase tracking-wider text-white hover:bg-brand-dark">
            Claim Free First Workout
          </BookButton>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[880px] px-5 pb-10 pt-20 sm:px-8">
        <h2 className="mb-8 text-center font-display text-[clamp(28px,4vw,34px)] font-extrabold tracking-[-0.02em] text-ink">
          Common questions
        </h2>
        <div className="flex flex-col gap-3.5">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-xl border border-line bg-white px-7 py-6">
              <div className="mb-2 font-display text-[17px] font-extrabold text-ink">{f.q}</div>
              <div className="text-[15px] leading-relaxed text-muted">{f.a}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
