"use client";

import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import { getGreeting, formatDate } from "@/lib/utils";
import { LogOut } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   Header Component

   UX Rationale:
   - Personalized greeting creates emotional connection (uses Google name)
   - Avatar from Google adds personal touch
   - Date context helps user orient in time
   - Sign out button is accessible but not distracting
   - Clean, minimal design that doesn't compete with content
   ═══════════════════════════════════════════════════════════════════════════ */

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { settings } = useApp();
  const { user, signOut } = useAuth();
  const greeting = getGreeting();
  const today = formatDate(new Date());

  const displayName = user?.displayName || settings.name;

  return (
    <header className="mb-6 md:mb-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          {title ? (
            <>
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              )}
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">{today}</p>
              <h1 className="text-2xl font-semibold tracking-tight">
                {greeting}, {displayName}
              </h1>
            </>
          )}
        </div>

        {/* User Avatar & Sign Out */}
        {user && (
          <div className="flex items-center gap-2 shrink-0">
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-8 h-8 rounded-full border border-border"
                referrerPolicy="no-referrer"
              />
            )}
            <button
              onClick={signOut}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

