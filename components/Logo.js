export default function Logo({ wordmark = "#14110F", sub = "#9a938b", className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="36" height="32" viewBox="0 0 64 56" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M32 6 L52 26 L43 26 L32 15 L21 26 L12 26 Z" fill="#EC5526" />
        <rect x="16" y="36" width="32" height="5" rx="1" fill="#EC5526" />
        <rect x="9" y="32" width="6" height="13" rx="1" fill="#EC5526" />
        <rect x="49" y="32" width="6" height="13" rx="1" fill="#EC5526" />
      </svg>
      <div className="leading-none">
        <div className="font-display font-black text-[20px] tracking-[0.04em]" style={{ color: wordmark }}>
          UPRISING
        </div>
        <div className="font-sans font-semibold text-[8px] mt-[3px] tracking-[0.34em]" style={{ color: sub }}>
          NUTRITION &amp; TRAINING
        </div>
      </div>
    </div>
  );
}
