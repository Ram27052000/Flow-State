"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════════
   Today's Habits Component

   UX Rationale:
   - Quick access to toggle today's habits
   - Visual checkbox provides satisfying completion feedback
   - Progress indicator shows daily advancement
   - Emoji icons add personality without clutter
   - Minimal tap targets with clear affordances
   ═══════════════════════════════════════════════════════════════════════════ */

export function TodaysHabits() {
  const { habits, toggleHabitToday, isHabitCompletedToday, summary, settings } =
    useApp();

  const todayProgress = summary.totalHabits
    ? (summary.completedToday / summary.totalHabits) * 100
    : 0;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Today&apos;s Habits</CardTitle>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {summary.completedToday} of {summary.totalHabits}
          </span>
        </div>
        <Progress
          value={todayProgress}
          variant={todayProgress === 100 ? "success" : "default"}
          size="sm"
          className="mt-2"
        />
      </CardHeader>
      <CardContent className="pt-0 pb-2">
        <ul className="space-y-1" role="list" aria-label="Habits list">
          <AnimatePresence mode="popLayout">
            {habits.map((habit) => {
              const isCompleted = isHabitCompletedToday(habit.id);
              return (
                <motion.li
                  key={habit.id}
                  layout={!settings.reducedMotion}
                  initial={settings.reducedMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={settings.reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                >
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-3 h-12 px-3 font-normal group",
                      isCompleted && "text-muted-foreground"
                    )}
                    onClick={() => toggleHabitToday(habit.id)}
                    aria-pressed={isCompleted}
                    aria-label={`${habit.name}: ${isCompleted ? "completed" : "not completed"}`}
                  >
                    {/* Checkbox */}
                    <span
                      className={cn(
                        "flex items-center justify-center w-5 h-5 rounded-md border-2 transition-all duration-200",
                        isCompleted
                          ? "bg-success border-success text-success-foreground"
                          : "border-muted-foreground/30 group-hover:border-primary/50"
                      )}
                      aria-hidden="true"
                    >
                      {isCompleted && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>

                    {/* Icon */}
                    <span className="text-base" role="img" aria-hidden="true">
                      {habit.icon}
                    </span>

                    {/* Label */}
                    <span
                      className={cn(
                        "flex-1 text-left text-sm transition-all",
                        isCompleted && "line-through opacity-60"
                      )}
                    >
                      {habit.name}
                    </span>

                    {/* Target */}
                    <span className="text-xs text-muted-foreground">
                      {habit.targetCount} {habit.unit}
                    </span>
                  </Button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </CardContent>
    </Card>
  );
}

