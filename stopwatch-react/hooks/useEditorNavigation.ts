import { useEffect, useRef } from "react";

export function useEditorNavigation(
  selected: boolean,
  modal: boolean,
  close: () => void,
) {
  const depth = Number(selected) + Number(modal);
  const unwinding = useRef(false);
  const entries = useRef(0);
  useEffect(() => {
    const pop = () => {
      if (unwinding.current) {
        unwinding.current = false;
        return;
      }
      if (!entries.current) return;
      entries.current--;
      close();
    };
    const key = (e: KeyboardEvent) => {
      if (
        e.key !== "Escape" ||
        !depth ||
        document.querySelector("[data-drag-card]")
      )
        return;
      e.preventDefault();
      close();
    };
    window.addEventListener("popstate", pop);
    window.addEventListener("keydown", key, true);
    return () => {
      window.removeEventListener("popstate", pop);
      window.removeEventListener("keydown", key, true);
    };
  }, [depth, close]);
  useEffect(() => {
    while (entries.current < depth) {
      window.history.pushState(
        { ...window.history.state, lapLayer: ++entries.current },
        "",
      );
    }
    if (entries.current > depth) {
      const steps = depth - entries.current;
      entries.current = depth;
      unwinding.current = true;
      window.history.go(steps);
    }
  }, [depth]);
}
