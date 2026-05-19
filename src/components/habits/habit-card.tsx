"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { calculateStreak } from "@/lib/utils";

/* ═══════════════════════════════════════════════════════════════════════════
   Habit Card Component

   UX Rationale:
   - Full habit details visible at a glance
   - Category badge aids quick scanning
   - Streak counter motivates continued engagement
   - Week view shows recent history pattern
   - Delete action requires deliberate interaction
   ═══════════════════════════════════════════════════════════════════════════ */

interface HabitCardProps {
  habit: {
    id: string;
    name: string;
    description: string;
    category: string;
    targetCount: number;
    unit: string;
    icon: string;
    color: string;
    completions: Record<string, boolean>;
  };
}

export function HabitCard({ habit }: HabitCardProps) {
  const { toggleHabitToday, deleteHabit, isHabitCompletedToday } = useApp();
  const isCompleted = isHabitCompletedToday(habit.id);
  const streak = calculateStreak(habit.completions);

  // Get last 7 days completion status
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().split("T")[0];
    const dayNames = ["S", "M", "T", "W", "T", "F", "S"];
    return {
      day: dayNames[d.getDay()],
      completed: habit.completions[key] ?? false,
      isToday: i === 6,
    };
  });

  const categoryColors: Record<string, string> = {
    mobility: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    mindfulness: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    hydration: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    sleep: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    movement: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    nutrition: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  };

  return (
    <Card className="group">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Completion Toggle */}
          <button
            onClick={() => toggleHabitToday(habit.id)}
            className={cn(
              "flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200",
              isCompleted
                ? "bg-success text-success-foreground"
                : "bg-muted hover:bg-muted/80"
            )}
            aria-label={`Mark ${habit.name} as ${isCompleted ? "incomplete" : "complete"}`}
          >
            {isCompleted ? (
              <Check className="w-5 h-5" strokeWidth={2.5} />
            ) : (
              <span className="text-xl">{habit.icon}</span>
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-medium text-sm leading-tight">
                  {habit.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                  {habit.description}
                </p>
              </div>
              <Badge
                className={cn(
                  "flex-shrink-0 capitalize text-[10px]",
                  categoryColors[habit.category] || "bg-muted text-muted-foreground"
                )}
              >
                {habit.category}
              </Badge>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Target:</span>
                <span className="text-xs font-medium">
                  {habit.targetCount} {habit.unit}
                </span>
              </div>
              {streak > 0 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-muted-foreground">Streak:</span>
                  <span className="text-xs font-medium text-success">
                    {streak} {streak === 1 ? "day" : "days"}
                  </span>
                </div>
              )}
            </div>

            {/* Week View */}
            <div className="flex items-center gap-1.5 mt-3">
              {last7Days.map((day, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col items-center",
                    day.isToday && "relative"
                  )}
                >
                  <span className="text-[9px] text-muted-foreground mb-1">
                    {day.day}
                  </span>
                  <div
                    className={cn(
                      "w-6 h-6 rounded-md flex items-center justify-center transition-colors",
                      day.completed
                        ? "bg-success/20 text-success"
                        : "bg-muted",
                      day.isToday && "ring-2 ring-primary/30"
                    )}
                  >
                    {day.completed && (
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delete Button */}
          <Button
            variant="ghost"
            size="icon-sm"
            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
            onClick={() => deleteHabit(habit.id)}
            aria-label={`Delete ${habit.name}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

