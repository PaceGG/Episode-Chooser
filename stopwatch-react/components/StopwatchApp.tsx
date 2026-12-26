// src/components/StopwatchApp.tsx
"use client";

import React from "react";
import { useAppBadge } from "@/hooks/useAppBadge";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { useVirtualKeyboard } from "@/hooks/useVirtualKeyboard";
import { ControlsBar } from "./controls/ControlsBar";
import { MainDisplay } from "./display/MainDisplay";
import { LapsList } from "./laps/LapsList";
import { TopBar } from "./layout/top-bar/TopBar";
import { SessionModal } from "./modals/SessionModal";
import { ThemeModal } from "./modals/ThemeModal";
import { Toast } from "./ui/Toast";

export function StopwatchApp() {
  useKeyboardShortcuts();
  useAppBadge();

  const kbOpen = useVirtualKeyboard();

  return (
    <>
      <TopBar />
      <MainDisplay kbOpen={kbOpen} />
      <LapsList kbOpen={kbOpen} />
      <ControlsBar />
      <Toast />
      <SessionModal />
      <ThemeModal />
    </>
  );
}
