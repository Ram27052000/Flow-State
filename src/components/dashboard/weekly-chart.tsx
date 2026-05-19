"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

/* ═══════════════════════════════════════════════════════════════════════════
   Weekly Chart Component

   UX Rationale:
   - Area chart provides soft, calming visualization
   - 7-day window is cognitively manageable
   - Gradient fill creates depth without harshness
   - Minimalist axis labels reduce visual noise
   - Responsive design adapts to container
   ═══════════════════════════════════════════════════════════════════════════ */

export function WeeklyChart() {
  const { chartData } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Weekly Progress</CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="h-[160px] w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="hsl(var(--color-primary))"
                    stopOpacity={0.3}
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
                tick={{ fontSize: 11, fill: "hsl(var(--color-muted-foreground))" }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "hsl(var(--color-muted-foreground))" }}
                domain={[0, 100]}
                ticks={[0, 50, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-popover border border-border rounded-lg px-3 py-2 shadow-md">
                        <p className="text-xs text-muted-foreground">
                          {data.day}
                        </p>
                        <p className="text-sm font-semibold">
                          {data.completed}/{data.total} completed
                        </p>
                        <p className="text-xs text-primary font-medium">
                          {data.rate}% rate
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
                fill="url(#progressGradient)"
              />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full animate-pulse bg-muted rounded-lg" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

