// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import React from "react";
import { AppProviders } from "@/providers/AppProviders";

export const metadata: Metadata = {
  title: "Секундомер",
  description: "Секундомер с катами и сессиями",
  applicationName: "Секундомер",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Секундомер",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
