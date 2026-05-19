"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Target,
  BarChart3,
  Settings,
  Sparkles,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   Navigation Component

   UX Rationale:
   - Bottom navigation on mobile (thumb-zone optimized)
   - Sidebar on desktop (conventional, scannable)
   - Clear active states for orientation
   - Minimal icons with labels for clarity
   - Calm transitions that don't distract
   ═══════════════════════════════════════════════════════════════════════════ */

const routes = [
  {
    href: "/",
    label: "Today",
    icon: LayoutDashboard,
    description: "Daily overview",
  },
  {
    href: "/habits",
    label: "Habits",
    icon: Target,
    description: "Track routines",
  },
  {
    href: "/stats",
    label: "Progress",
    icon: BarChart3,
    description: "View trends",
  },
  {
    href: "/settings",
    label: "Settings",
    icon: Settings,
    description: "Preferences",
  },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {/* ─── Desktop Sidebar ──────────────────────────────────────────────── */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-30">
        <div className="flex flex-col flex-grow bg-card border-r border-border">
          {/* Logo */}
          <div className="flex items-center gap-2.5 h-16 px-6 border-b border-border">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              FlowState
            </span>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
            {routes.map((route) => {
              const isActive = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <route.icon
                    className={cn(
                      "w-5 h-5 flex-shrink-0",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}
                    aria-hidden="true"
                  />
                  <span>{route.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Sustainable wellness tracking
            </p>
          </div>
        </div>
      </aside>

      {/* ─── Mobile Bottom Navigation ─────────────────────────────────────── */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border safe-area-pb"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around h-16 px-2">
          {routes.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 w-16 h-12 rounded-xl transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground active:text-foreground"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <route.icon
                  className={cn(
                    "w-5 h-5",
                    isActive && "text-primary"
                  )}
                  aria-hidden="true"
                />
                <span className="text-[10px] font-medium">{route.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

