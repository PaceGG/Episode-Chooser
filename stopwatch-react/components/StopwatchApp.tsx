// src/components/StopwatchApp.tsx
"use client";

import React from "react";
import { useAppBadge } from "@/hooks/useAppBadge";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { usePwaLifecycle } from "@/hooks/usePwaLifecycle";
import { useVirtualKeyboard } from "@/hooks/useVirtualKeyboard";
import { ControlsBar } from "./controls/ControlsBar";
import { MainDisplay } from "./display/MainDisplay";
import { LapsList } from "./laps/LapsList";
import { TopBar } from "./layout/TopBar";
import { SessionModal } from "./modals/SessionModal";
import { ThemeModal } from "./modals/ThemeModal";
import { Toast } from "./ui/Toast";

export function StopwatchApp() {
  useKeyboardShortcuts();
  useAppBadge();

  const kbOpen = useVirtualKeyboard();
  const { canInstall, promptInstall } = usePwaLifecycle();

  return (
    <>
      <TopBar canInstall={canInstall} onInstallClick={promptInstall} />
      <MainDisplay kbOpen={kbOpen} />
      <LapsList kbOpen={kbOpen} />
      <ControlsBar />
      <Toast />
      <SessionModal />
      <ThemeModal />
    </>
  );
}
