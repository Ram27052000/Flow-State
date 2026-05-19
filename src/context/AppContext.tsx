"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Habit, DailyLog, UserSettings, WellnessSummary, ChartDataPoint } from "@/types";
import { DEFAULT_SETTINGS } from "@/lib/mockData";
import { calculateStreak } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppState {
  habits: Habit[];
  logs: DailyLog[];
  settings: UserSettings;
  summary: WellnessSummary;
  chartData: ChartDataPoint[];
  toggleHabitToday: (habitId: string) => void;
  addHabit: (habit: Omit<Habit, "id" | "completions" | "createdAt">) => void;
  deleteHabit: (habitId: string) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  isHabitCompletedToday: (habitId: string) => boolean;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext<AppState | null>(null);

// ─── Helpers ──────────────────────────────────────────────────────────────────

function todayKey(): string {
  return new Date().toISOString().split("T")[0];
}

function computeSummary(habits: Habit[], logs: DailyLog[]): WellnessSummary {
  const today = todayKey();
  const completedToday = habits.filter((h) => h.completions[today]).length;

  const streaks = habits.map((h) => calculateStreak(h.completions));
  const currentStreak = streaks.length ? Math.max(...streaks) : 0;
  const longestStreak = currentStreak; // simplified for mock

  // Weekly rate
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  });
  let weekTotal = 0, weekCompleted = 0;
  last7.forEach((date) => {
    habits.forEach((h) => {
      weekTotal++;
      if (h.completions[date]) weekCompleted++;
    });
  });

  // Monthly rate
  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  });
  let monthTotal = 0, monthCompleted = 0;
  last30.forEach((date) => {
    habits.forEach((h) => {
      monthTotal++;
      if (h.completions[date]) monthCompleted++;
    });
  });

  return {
    totalHabits: habits.length,
    completedToday,
    currentStreak,
    longestStreak,
    weeklyCompletionRate: weekTotal ? Math.round((weekCompleted / weekTotal) * 100) : 0,
    monthlyCompletionRate: monthTotal ? Math.round((monthCompleted / monthTotal) * 100) : 0,
  };
}

function computeChartData(habits: Habit[]): ChartDataPoint[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const date = d.toISOString().split("T")[0];
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const day = days[d.getDay()];
    const total = habits.length;
    const completed = habits.filter((h) => h.completions[date]).length;
    return { day, completed, total, rate: total ? Math.round((completed / total) * 100) : 0 };
  });
}

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded — silently fail
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  // Use user email as key prefix so each user gets their own data
  const storagePrefix = user?.email ? `fs_${user.email}_` : "fs_";

  const [habits, setHabits] = useState<Habit[]>(() =>
    load(`${storagePrefix}habits`, [])
  );
  const [logs, setLogs] = useState<DailyLog[]>(() =>
    load(`${storagePrefix}logs`, [])
  );
  const [settings, setSettings] = useState<UserSettings>(() => {
    const defaultWithName = {
      ...DEFAULT_SETTINGS,
      name: user?.displayName || DEFAULT_SETTINGS.name,
    };
    return load(`${storagePrefix}settings`, defaultWithName);
  });

  // Reload data when user changes (login/logout)
  useEffect(() => {
    const defaultWithName = {
      ...DEFAULT_SETTINGS,
      name: user?.displayName || DEFAULT_SETTINGS.name,
    };
    const newHabits = load(`${storagePrefix}habits`, []);
    const newLogs = load(`${storagePrefix}logs`, []);
    const newSettings = load(`${storagePrefix}settings`, defaultWithName);

    // Use functional updates to batch state changes
    setHabits(() => newHabits);
    setLogs(() => newLogs);
    setSettings(() => newSettings);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storagePrefix]);

  // Persist to localStorage on change
  useEffect(() => { save(`${storagePrefix}habits`, habits); }, [habits, storagePrefix]);
  useEffect(() => { save(`${storagePrefix}logs`, logs); }, [logs, storagePrefix]);
  useEffect(() => { save(`${storagePrefix}settings`, settings); }, [settings, storagePrefix]);

  const isHabitCompletedToday = useCallback(
    (habitId: string) => {
      const h = habits.find((h) => h.id === habitId);
      return h?.completions[todayKey()] ?? false;
    },
    [habits]
  );

  const toggleHabitToday = useCallback((habitId: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const key = todayKey();
        return {
          ...h,
          completions: {
            ...h.completions,
            [key]: !h.completions[key],
          },
        };
      })
    );
  }, []);

  const addHabit = useCallback(
    (habit: Omit<Habit, "id" | "completions" | "createdAt">) => {
      const newHabit: Habit = {
        ...habit,
        id: `h_${Date.now()}`,
        completions: {},
        createdAt: todayKey(),
      };
      setHabits((prev) => [...prev, newHabit]);
    },
    []
  );

  const deleteHabit = useCallback((habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const summary = computeSummary(habits, logs);
  const chartData = computeChartData(habits);

  return (
    <AppContext.Provider
      value={{
        habits,
        logs,
        settings,
        summary,
        chartData,
        toggleHabitToday,
        addHabit,
        deleteHabit,
        updateSettings,
        isHabitCompletedToday,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
