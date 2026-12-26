"use client";

import { createContext, useContext, type PropsWithChildren } from "react";
import { useVirtualKeyboard } from "@/hooks/useVirtualKeyboard";

const VirtualKeyboardContext = createContext(false);

export function VirtualKeyboardProvider({ children }: PropsWithChildren) {
  const isOpen = useVirtualKeyboard();

  return (
    <VirtualKeyboardContext.Provider value={isOpen}>
      {children}
    </VirtualKeyboardContext.Provider>
  );
}

export function useKeyboardOpen() {
  return useContext(VirtualKeyboardContext);
}
