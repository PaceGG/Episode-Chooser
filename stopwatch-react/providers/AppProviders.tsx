"use client";

import React, { useEffect } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { ThemeProvider } from "styled-components";
import { store, useAppDispatch, useAppSelector } from "@/store";
import { hydrateFromStorage } from "@/store/thunks/stopwatch.thunks";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { StyledComponentsRegistry } from "@/styles/registry/StyledComponentsRegistry";
import { THEMES_MAP } from "@/styles/themes";
import { StopwatchTickerProvider } from "./StopwatchTickerContext";

function ThemeAndHydrationShell({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const activeThemeId = useAppSelector((state) => state.ui.activeTheme);
  const theme = THEMES_MAP[activeThemeId];

  useEffect(() => {
    dispatch(hydrateFromStorage());
  }, [dispatch]);

  useEffect(() => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", theme.meta.themeColor);
  }, [theme.meta.themeColor]);

  useEffect(() => {
    const href = theme.meta.fontStylesheet;
    if (!href) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
    return () => link.remove();
  }, [theme.meta.fontStylesheet]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <StopwatchTickerProvider>{children}</StopwatchTickerProvider>
    </ThemeProvider>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <ReduxProvider store={store}>
        <ThemeAndHydrationShell>{children}</ThemeAndHydrationShell>
      </ReduxProvider>
    </StyledComponentsRegistry>
  );
}
