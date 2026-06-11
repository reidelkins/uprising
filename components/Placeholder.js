// Striped placeholder block for imagery that hasn't been supplied yet.
export default function Placeholder({ label, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{
        background:
          "repeating-linear-gradient(45deg,#efe9e2,#efe9e2 14px,#e7e0d7 14px,#e7e0d7 28px)",
      }}
    >
      <span className="px-2 text-center font-mono text-[11px] tracking-wide text-[#b3aaa0]">
        {label}
      </span>
    </div>
  );
}
