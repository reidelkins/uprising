"use client";

import { useState } from "react";
import { WEEK } from "@/lib/data";

export default function ScheduleTabs() {
  const [day, setDay] = useState("Mon");
  const current = WEEK.find((w) => w.day === day) || WEEK[0];

  return (
    <div className="rounded-2xl border border-line bg-cream p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2">
        {WEEK.map((w) => {
          const active = w.day === day;
          return (
            <button
              key={w.day}
              type="button"
              onClick={() => setDay(w.day)}
              className={
                "rounded-lg px-3.5 py-2 font-display text-[13px] font-bold tracking-wide " +
                (active
                  ? "border border-brand bg-brand text-white"
                  : "border border-line bg-white text-[#3b3631] hover:border-brand")
              }
            >
              {w.day}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col">
        {current.classes.length === 0 ? (
          <div className="py-6 text-center font-sans text-[15px] text-faint">
            Rest day — recover and come back strong.
          </div>
        ) : (
          current.classes.map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-between border-b border-line px-2 py-3.5 last:border-b-0"
            >
              <div className="flex items-center gap-4">
                <span className="w-[78px] font-display text-[15px] font-extrabold text-ink">
                  {c.time}
                </span>
                <span className="font-sans text-[15px] font-semibold text-[#3b3631]">{c.name}</span>
              </div>
              <span className="font-sans text-[13px] font-medium text-faint">Coach Jezza</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
