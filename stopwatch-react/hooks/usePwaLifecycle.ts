// src/hooks/usePwaLifecycle.ts
import { useCallback, useEffect, useState } from "react";
import { generateStopwatchIconDataUrl } from "@/core/utils/pwa-icon.utils";
import { useAppDispatch } from "@/store";
import { triggerToast } from "@/store/thunks/stopwatch.thunks";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function usePwaLifecycle() {
  const dispatch = useAppDispatch();
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  // Динамические иконки и manifest
  useEffect(() => {
    const icon192 = generateStopwatchIconDataUrl(192, false);
    const icon512 = generateStopwatchIconDataUrl(512, false);
    const icon180 = generateStopwatchIconDataUrl(180, false);
    const iconMaskable = generateStopwatchIconDataUrl(512, true);

    let appleLink = document.querySelector('link[rel="apple-touch-icon"]');
    if (!appleLink) {
      appleLink = document.createElement("link");
      appleLink.setAttribute("rel", "apple-touch-icon");
      document.head.appendChild(appleLink);
    }
    appleLink.setAttribute("href", icon180);

    const appUrl = new URL("./", window.location.href).href;
    const manifest = {
      name: "Секундомер",
      short_name: "Секундомер",
      description: "Секундомер с катами и сессиями",
      start_url: appUrl,
      scope: appUrl,
      display: "standalone",
      orientation: "portrait",
      background_color: "#000000",
      theme_color: "#000000",
      lang: "ru",
      icons: [
        { src: icon192, sizes: "192x192", type: "image/png", purpose: "any" },
        { src: icon512, sizes: "512x512", type: "image/png", purpose: "any" },
        {
          src: iconMaskable,
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    };

    const blob = new Blob([JSON.stringify(manifest)], {
      type: "application/manifest+json",
    });
    const manifestUrl = URL.createObjectURL(blob);

    const manifestLink = document.createElement("link");
    manifestLink.rel = "manifest";
    manifestLink.href = manifestUrl;
    document.head.appendChild(manifestLink);

    return () => {
      URL.revokeObjectURL(manifestUrl);
      manifestLink.remove();
    };
  }, []);

  // Регистрация Service Worker
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker
      .register("./sw.js", { scope: "./" })
      .then((registration) => {
        registration.update();
        const onVisible = () => {
          if (!document.hidden) registration.update();
        };
        document.addEventListener("visibilitychange", onVisible);
      })
      .catch(console.error);

    const onControllerChange = () => {
      if (hadController) {
        window.location.reload();
      }
    };

    navigator.serviceWorker.addEventListener(
      "controllerchange",
      onControllerChange,
    );
    return () => {
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        onControllerChange,
      );
    };
  }, []);

  // Обработка события установки PWA
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setInstallPrompt(null);
      dispatch(triggerToast("Установлено"));
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, [dispatch]);

  const promptInstall = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    try {
      await installPrompt.userChoice;
    } catch {
      // Пользователь закрыл системный диалог
    }
    setInstallPrompt(null);
  }, [installPrompt]);

  return {
    canInstall: installPrompt !== null,
    promptInstall,
  };
}
