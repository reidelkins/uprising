"use client";

import { useModal } from "./Providers";

// A styled button that opens the Free First Workout modal from anywhere.
export default function BookButton({ children, className = "" }) {
  const { open } = useModal();
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
