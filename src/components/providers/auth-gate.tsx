"use client";

import { useAuth } from "@/context/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Sparkles } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   Auth Gate

   UX Rationale:
   - Protects app routes from unauthenticated access
   - Shows calm loading state during auth check
   - Redirects to login without jarring flashes
   - Login page itself is excluded from the gate
   ═══════════════════════════════════════════════════════════════════════════ */

export function AuthGate({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/login";

  useEffect(() => {
    if (!loading && !user && !isLoginPage) {
      router.replace("/login");
    }
  }, [user, loading, isLoginPage, router]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated and not on login page — show nothing while redirecting
  if (!user && !isLoginPage) {
    return null;
  }

  // On login page, render without Shell wrapper
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Authenticated — render normally
  return <>{children}</>;
}

