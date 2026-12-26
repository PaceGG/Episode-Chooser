// src/components/StopwatchApp.tsx
"use client";

import React from "react";
import { useAppBadge } from "@/hooks/useAppBadge";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { VirtualKeyboardProvider } from "@/providers/VirtualKeyboardContext";
import { ControlsBar } from "./controls/ControlsBar";
import { MainDisplay } from "./display/main-display/MainDisplay";
import { LapsList } from "./laps/LapsList";
import { TopBar } from "./layout/top-bar/TopBar";
import { SessionModal } from "./modals/SessionModal";
import { ThemeModal } from "./modals/ThemeModal";
import { Toast } from "./ui/Toast";

export function StopwatchApp() {
  useKeyboardShortcuts();
  useAppBadge();

  return (
    <>
      <TopBar />
      <VirtualKeyboardProvider>
        <MainDisplay />
        <LapsList />
      </VirtualKeyboardProvider>
      <ControlsBar />
      <Toast />
      <SessionModal />
      <ThemeModal />
    </>
  );
}
