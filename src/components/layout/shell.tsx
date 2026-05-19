"use client";

import { type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navigation } from "./navigation";

/* ═══════════════════════════════════════════════════════════════════════════
   Shell Component

   UX Rationale:
   - Consistent layout structure across all pages
   - Responsive breakpoints optimized for content
   - Safe area padding for mobile devices
   - Smooth scrolling container
   - Login page renders without navigation shell
   ═══════════════════════════════════════════════════════════════════════════ */

interface ShellProps {
  children: ReactNode;
}

export function Shell({ children }: ShellProps) {
  const pathname = usePathname();

  // Login page renders without shell
  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Main content area */}
      <main className="md:pl-64">
        <div className="px-4 py-6 md:px-8 md:py-8 pb-24 md:pb-8 max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

