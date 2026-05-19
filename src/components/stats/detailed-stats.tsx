"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { calculateStreak } from "@/lib/utils";

export function DetailedStats() {
  const { habits, chartData, summary } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const habitStats = habits.map((habit) => {
    const streak = calculateStreak(habit.completions);
    const completions = Object.values(habit.completions).filter(Boolean).length;
    const totalDays = Object.keys(habit.completions).length;
    const rate = totalDays > 0 ? Math.round((completions / totalDays) * 100) : 0;
    return { id: habit.id, name: habit.name, icon: habit.icon, streak, rate };
  });

  const categoryData = habits.reduce((acc, habit) => {
    const cat = habit.category;
    if (!acc[cat]) acc[cat] = { category: cat, count: 0, completed: 0 };
    acc[cat].count++;
    const todayKey = new Date().toISOString().split("T")[0];
    if (habit.completions[todayKey]) acc[cat].completed++;
    return acc;
  }, {} as Record<string, { category: string; count: number; completed: number }>);

  const categoryChartData = Object.values(categoryData).map((d) => ({
    ...d,
    rate: d.count > 0 ? Math.round((d.completed / d.count) * 100) : 0,
  }));

  const categoryColors: Record<string, string> = {
    mobility: "#f97316",
    mindfulness: "#8b5cf6",
    hydration: "#0ea5e9",
    movement: "#22c55e",
    sleep: "#6366f1",
    nutrition: "#f59e0b",
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary tabular-nums">
              {summary.currentStreak}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Current Streak</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold tabular-nums">
              {summary.weeklyCompletionRate}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">Weekly Rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold tabular-nums">
              {summary.monthlyCompletionRate}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">Monthly Rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold tabular-nums">{habits.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Active Habits</p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">7-Day Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="statsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="hsl(var(--color-primary))"
                      stopOpacity={0.4}
                    />
                    <stop
                      offset="100%"
                      stopColor="hsl(var(--color-primary))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "hsl(var(--color-muted-foreground))",
                  }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "hsl(var(--color-muted-foreground))",
                  }}
                  domain={[0, 100]}
                  ticks={[0, 50, 100]}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload?.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-popover border border-border rounded-lg px-3 py-2 shadow-md">
                          <p className="text-sm font-semibold">{data.rate}%</p>
                          <p className="text-xs text-muted-foreground">
                            {data.completed}/{data.total} completed
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="hsl(var(--color-primary))"
                  strokeWidth={2}
                  fill="url(#statsGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
            ) : (
              <div className="h-full w-full animate-pulse bg-muted rounded-lg" />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      {categoryChartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Today by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[180px] w-full">
              {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryChartData}
                  layout="vertical"
                  margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
                >
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    type="category"
                    dataKey="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 11,
                      fill: "hsl(var(--color-muted-foreground))",
                    }}
                    width={80}
                    tickFormatter={(v) =>
                      v.charAt(0).toUpperCase() + v.slice(1)
                    }
                  />
                  <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={20}>
                    {categoryChartData.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={categoryColors[entry.category] || "#888"}
                        fillOpacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              ) : (
                <div className="h-full w-full animate-pulse bg-muted rounded-lg" />
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Individual Habit Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Habit Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {habitStats.map((stat) => (
            <div key={stat.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-base">{stat.icon}</span>
                  <span className="text-sm font-medium">{stat.name}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{stat.streak} day streak</span>
                  <span className="font-medium text-foreground">
                    {stat.rate}%
                  </span>
                </div>
              </div>
              <Progress
                value={stat.rate}
                variant={stat.rate >= 70 ? "success" : "default"}
                size="sm"
              />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

