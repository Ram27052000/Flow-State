"use client";

import { useApp } from "@/context/AppContext";
import { Header } from "@/components/layout";
import { HabitCard, AddHabitForm } from "@/components/habits";

/* ═══════════════════════════════════════════════════════════════════════════
   Habits Page
   
   UX Rationale:
   - Full habit management in one location
   - Add habit form uses progressive disclosure
   - Cards show detailed habit information with week view
   - Delete actions require deliberate interaction
   - Empty state encourages habit creation
   ═══════════════════════════════════════════════════════════════════════════ */

export default function HabitsPage() {
  const { habits } = useApp();

  return (
    <>
      <Header
        title="Habits"
        subtitle="Build sustainable routines that support your wellbeing"
      />

      <div className="space-y-4">
        {/* Add New Habit */}
        <AddHabitForm />

        {/* Habit List */}
        {habits.length > 0 ? (
          <div className="space-y-3">
            {habits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">
              No habits yet. Add your first habit above to get started.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

