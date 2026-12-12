import { useEffect, useState } from "react";

export function useVirtualKeyboard(): boolean {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const updateKeyboardState = () => {
      const shrunk = window.innerHeight - vv.height > 120;
      setIsKeyboardOpen(shrunk);
    };

    vv.addEventListener("resize", updateKeyboardState);
    vv.addEventListener("scroll", updateKeyboardState);
    return () => {
      vv.removeEventListener("resize", updateKeyboardState);
      vv.removeEventListener("scroll", updateKeyboardState);
    };
  }, []);

  return isKeyboardOpen;
}
