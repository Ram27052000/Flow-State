"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useApp } from "@/context/AppContext";
import { useEffect, type ReactNode } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   Theme Provider

   UX Rationale:
   - Seamless theme switching without flash
   - Respects system preferences
   - Syncs with app settings for accessibility options
   ═══════════════════════════════════════════════════════════════════════════ */

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ThemeSync>{children}</ThemeSync>
    </NextThemesProvider>
  );
}

function ThemeSync({ children }: { children: ReactNode }) {
  const { settings } = useApp();

  useEffect(() => {
    const html = document.documentElement;

    // Apply accessibility settings
    if (settings.reducedMotion) {
      html.classList.add("reduced-motion");
    } else {
      html.classList.remove("reduced-motion");
    }

    if (settings.highContrast) {
      html.classList.add("high-contrast");
    } else {
      html.classList.remove("high-contrast");
    }

    // Apply font size
    html.classList.remove("font-size-sm", "font-size-md", "font-size-lg");
    html.classList.add(`font-size-${settings.fontSize}`);
  }, [settings.reducedMotion, settings.highContrast, settings.fontSize]);

  return <>{children}</>;
}

