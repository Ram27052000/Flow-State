"use client";

import { Header } from "@/components/layout";
import { DetailedStats } from "@/components/stats";

/* ═══════════════════════════════════════════════════════════════════════════
   Statistics Page

   UX Rationale:
   - Comprehensive progress overview for motivation
   - Multiple visualizations for different insights
   - Category breakdown shows habit diversity
   - Individual habit performance for reflection
   - Calm colors maintain the app's aesthetic
   ═══════════════════════════════════════════════════════════════════════════ */

export default function StatsPage() {
  return (
    <>
      <Header
        title="Progress"
        subtitle="Track your wellness journey over time"
      />

      <DetailedStats />
    </>
  );
}

