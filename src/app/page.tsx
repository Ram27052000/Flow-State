"use client";

import { Header } from "@/components/layout";
import { StatsOverview, TodaysHabits, WeeklyChart } from "@/components/dashboard";

/* ═══════════════════════════════════════════════════════════════════════════
   Dashboard Page

   UX Rationale:
   - Personalized greeting creates emotional connection
   - Stats overview provides quick glance of progress
   - Today's habits are the primary action area
   - Weekly chart shows trends without overwhelming
   - Vertical layout prioritizes most important actions
   ═══════════════════════════════════════════════════════════════════════════ */

export default function DashboardPage() {
  return (
    <>
      <Header />

      <div className="space-y-6">
        {/* Quick Stats */}
        <section aria-label="Statistics overview">
          <StatsOverview />
        </section>

        {/* Today's Habits */}
        <section aria-label="Today's habits">
          <TodaysHabits />
        </section>

        {/* Weekly Progress Chart */}
        <section aria-label="Weekly progress">
          <WeeklyChart />
        </section>
      </div>
    </>
  );
}
