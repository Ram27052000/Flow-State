"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { CircularProgress } from "@/components/ui/progress";
import { Flame, TrendingUp, Calendar, Target } from "lucide-react";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════════════════════════════════
   Stats Cards

   UX Rationale:
   - Grid layout provides scannable overview
   - Icons aid quick recognition
   - Progress visualization for completion rate
   - Subtle color coding for context
   - Numbers are prominent for at-a-glance reading
   ═══════════════════════════════════════════════════════════════════════════ */

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  variant?: "default" | "primary" | "success";
  progress?: number;
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "default",
  progress,
}: StatCardProps) {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {title}
            </p>
            <p
              className={cn(
                "text-2xl font-semibold tracking-tight tabular-nums",
                variant === "primary" && "text-primary",
                variant === "success" && "text-success"
              )}
            >
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {progress !== undefined ? (
            <CircularProgress
              value={progress}
              size={44}
              strokeWidth={3}
              variant={variant === "success" ? "success" : "default"}
            >
              <span className="text-[10px] font-medium tabular-nums">
                {progress}%
              </span>
            </CircularProgress>
          ) : (
            <div
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-xl",
                variant === "default" && "bg-muted",
                variant === "primary" && "bg-primary/10",
                variant === "success" && "bg-success/10"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5",
                  variant === "default" && "text-muted-foreground",
                  variant === "primary" && "text-primary",
                  variant === "success" && "text-success"
                )}
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsOverview() {
  const { summary, habits } = useApp();

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      <StatCard
        title="Today"
        value={`${summary.completedToday}/${summary.totalHabits}`}
        subtitle="habits completed"
        icon={Target}
        variant="primary"
        progress={
          summary.totalHabits
            ? Math.round((summary.completedToday / summary.totalHabits) * 100)
            : 0
        }
      />
      <StatCard
        title="Streak"
        value={summary.currentStreak}
        subtitle={summary.currentStreak === 1 ? "day" : "days"}
        icon={Flame}
        variant={summary.currentStreak >= 7 ? "success" : "default"}
      />
      <StatCard
        title="This Week"
        value={`${summary.weeklyCompletionRate}%`}
        subtitle="completion rate"
        icon={TrendingUp}
        variant={summary.weeklyCompletionRate >= 70 ? "success" : "default"}
      />
      <StatCard
        title="Total"
        value={habits.length}
        subtitle={habits.length === 1 ? "active habit" : "active habits"}
        icon={Calendar}
      />
    </div>
  );
}

