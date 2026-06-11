import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import { WEEK, CALENDAR_EMBED_SRC } from "@/lib/data";

export default function Schedule() {
  return (
    <>
      <Nav active="schedule" />

      {/* HEADER */}
      <section className="mx-auto max-w-site px-5 pt-16 sm:px-8 lg:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.18em] text-brand">
              CLASS SCHEDULE
            </div>
            <h1 className="mb-4 font-display text-[clamp(40px,7vw,58px)] font-black leading-[1] tracking-[-0.025em] text-ink">
              Six days a week.
            </h1>
            <p className="max-w-[520px] text-[18px] leading-relaxed text-muted">
              Mornings before work, midday, and evenings. Every class is coach-led and scales to your
              level. New here? Your first one&apos;s free.
            </p>
          </div>
          <BookButton className="whitespace-nowrap rounded-lg bg-brand px-7 py-4 font-display text-[14px] font-bold uppercase tracking-wider text-white hover:bg-brand-dark">
            Reserve a free spot
          </BookButton>
        </div>
      </section>

      {/* WEEK GRID */}
      <section className="mx-auto max-w-site px-5 pt-11 sm:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {WEEK.map((col) => (
            <div key={col.day} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="bg-ink py-3 text-center font-display text-[14px] font-extrabold tracking-[0.06em] text-white">
                {col.day}
              </div>
              <div className="flex min-h-[60px] flex-col gap-2 p-2.5">
                {col.classes.length === 0 ? (
                  <div className="flex h-full items-center justify-center px-1 py-4 text-center font-sans text-[12px] text-faint">
                    Rest day
                  </div>
                ) : (
                  col.classes.map((c, i) => (
                    <div key={i} className="rounded-[9px] border border-line bg-cream px-2.5 py-2.5">
                      <div className="font-display text-[12.5px] font-extrabold tracking-[0.02em] text-brand">
                        {c.time}
                      </div>
                      <div className="mt-0.5 font-sans text-[13px] font-semibold leading-tight text-ink">
                        {c.name}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 font-sans text-[13px] text-faint">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[11px] w-[11px] rounded-[3px] bg-brand" />
            All classes are 60 minutes
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[11px] w-[11px] rounded-[3px] bg-ink" />
            Coaches: Jezza · Sam · Court
          </span>
        </div>
      </section>

      {/* LIVE CALENDAR */}
      <section className="mt-16 border-y border-line bg-white">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8">
          <div className="mb-6 flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#FBEDE6]">
              <div className="h-[18px] w-[18px] rounded-[4px] border-[3px] border-brand" />
            </div>
            <div>
              <h2 className="mb-2 font-display text-[clamp(24px,4vw,30px)] font-extrabold tracking-[-0.02em] text-ink">
                The live calendar
              </h2>
              <p className="max-w-[680px] text-[16px] leading-relaxed text-muted">
                This pulls straight from a Google Calendar — so whoever runs the gym just edits
                classes in Google, and the website updates instantly. No code, no developer.{" "}
                <span className="italic text-[#a39c94]">
                  (Demo below shows a sample calendar; swap in Uprising&apos;s embed link in
                  lib/data.js.)
                </span>
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-cream">
            <iframe
              src={CALENDAR_EMBED_SRC}
              title="Uprising class calendar"
              className="block h-[520px] w-full border-0 sm:h-[620px]"
            />
          </div>
          <p className="mt-3.5 text-[13px] text-faint">
            Reserve your spot in class through the app or front desk — or{" "}
            <BookButton className="font-sans text-[13px] font-bold text-brand underline">
              book a free first workout
            </BookButton>
            .
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
