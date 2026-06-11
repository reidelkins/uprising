"use client";

import { useState, useEffect } from "react";

export default function FreeWorkoutModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  // Reset to the form view whenever the modal is re-opened.
  useEffect(() => {
    if (isOpen) setSubmitted(false);
  }, [isOpen]);

  // Lock body scroll while open.
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const firstName = (name || "").trim().split(" ")[0] || "friend";

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: connect to a form tool (Formspree / Netlify Forms / email).
    // For now this is a front-end stub that shows the confirmation state.
    setSubmitted(true);
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 backdrop-blur-sm p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[480px] overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="relative bg-brand px-7 py-6 sm:py-7">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-white"
          >
            ✕
          </button>
          <div className="font-display text-[12px] font-bold tracking-[0.16em] text-white/85">
            FREE FIRST WORKOUT
          </div>
          <div className="mt-2 font-display text-[24px] sm:text-[26px] font-black leading-tight text-white">
            Let&apos;s get you in for a class.
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="px-7 pb-8 pt-7">
            <p className="mb-5 text-[15px] leading-relaxed text-muted">
              Tell us a little about you and we&apos;ll reach out to lock in a time. No commitment —
              all levels welcome.
            </p>
            <div className="mb-5 flex flex-col gap-3.5">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="rounded-lg border border-[#ddd6cf] px-4 py-3.5 text-[15px] outline-none focus:border-brand"
              />
              <input
                type="email"
                placeholder="Email address"
                required
                className="rounded-lg border border-[#ddd6cf] px-4 py-3.5 text-[15px] outline-none focus:border-brand"
              />
              <input
                placeholder="Phone (for a quick confirmation text)"
                className="rounded-lg border border-[#ddd6cf] px-4 py-3.5 text-[15px] outline-none focus:border-brand"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-brand px-4 py-4 font-display text-[15px] font-extrabold uppercase tracking-wider text-white hover:bg-brand-dark"
            >
              Book My Free Workout
            </button>
          </form>
        ) : (
          <div className="px-7 pb-9 pt-9 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FBEDE6]">
              <span className="text-[30px] font-extrabold text-brand">✓</span>
            </div>
            <div className="mb-2.5 font-display text-[24px] font-black text-ink">
              You&apos;re in, {firstName}!
            </div>
            <p className="mx-auto mb-6 text-[15px] leading-relaxed text-muted">
              We&apos;ll reach out shortly to confirm your first class time. Come as you are — we
              can&apos;t wait to meet you.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#ddd6cf] bg-cream px-8 py-3.5 font-display text-[14px] font-bold uppercase tracking-wider text-ink hover:border-brand hover:text-brand"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
