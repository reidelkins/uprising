"use client";

import { createContext, useContext, useState } from "react";
import FreeWorkoutModal from "./FreeWorkoutModal";

const ModalContext = createContext(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  // Fallback no-ops so the app never crashes if used outside the provider.
  return ctx || { open: () => {}, close: () => {} };
}

export default function Providers({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const value = {
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
  return (
    <ModalContext.Provider value={value}>
      {children}
      <FreeWorkoutModal isOpen={isOpen} onClose={value.close} />
    </ModalContext.Provider>
  );
}
