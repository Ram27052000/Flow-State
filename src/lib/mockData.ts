import type { Habit, DailyLog, UserSettings } from "@/types";

// ─── Helpers ────────────────────────────────────────────────────────────────

function buildCompletions(patternLast30Days: number[]): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  const today = new Date();
  patternLast30Days.forEach((completed, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split("T")[0];
    result[key] = completed === 1;
  });
  return result;
}

// 1 = completed, 0 = missed, index 0 = today
const highConsistency  = [1,1,0,1,1,1,0,1,1,1,1,0,1,1,0,1,1,1,1,0,1,1,1,0,1,1,1,1,0,1];
const medConsistency   = [1,0,1,0,1,1,0,0,1,1,0,1,0,1,1,0,0,1,1,0,1,0,1,0,1,1,0,0,1,0];
const lowConsistency   = [1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0];
const perfectStreak    = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1];

// ─── Seed Data ───────────────────────────────────────────────────────────────

export const DEFAULT_HABITS: Habit[] = [
  {
    id: "h1",
    name: "Morning Mobility",
    description: "10 minutes of gentle joint mobility to wake the body.",
    category: "mobility",
    frequency: "daily",
    targetCount: 10,
    unit: "min",
    icon: "🌅",
    color: "#f97316",
    completions: buildCompletions(highConsistency),
    createdAt: "2025-01-01",
  },
  {
    id: "h2",
    name: "Mindful Breathing",
    description: "Box breathing or 4-7-8 method for stress regulation.",
    category: "mindfulness",
    frequency: "daily",
    targetCount: 5,
    unit: "min",
    icon: "🌬️",
    color: "#8b5cf6",
    completions: buildCompletions(perfectStreak),
    createdAt: "2025-01-01",
  },
  {
    id: "h3",
    name: "Hydration Goal",
    description: "Drink 8 glasses of water throughout the day.",
    category: "hydration",
    frequency: "daily",
    targetCount: 8,
    unit: "glasses",
    icon: "💧",
    color: "#0ea5e9",
    completions: buildCompletions(medConsistency),
    createdAt: "2025-01-05",
  },
  {
    id: "h4",
    name: "Evening Walk",
    description: "30-minute walk to decompress and move after work.",
    category: "movement",
    frequency: "daily",
    targetCount: 30,
    unit: "min",
    icon: "🚶",
    color: "#22c55e",
    completions: buildCompletions(lowConsistency),
    createdAt: "2025-01-10",
  },
  {
    id: "h5",
    name: "Sleep Wind-Down",
    description: "No screens 30 minutes before sleep. Read or journal.",
    category: "sleep",
    frequency: "daily",
    targetCount: 30,
    unit: "min",
    icon: "🌙",
    color: "#6366f1",
    completions: buildCompletions(medConsistency),
    createdAt: "2025-01-01",
  },
  {
    id: "h6",
    name: "Protein Intake",
    description: "Eat at least one high-protein meal per day.",
    category: "nutrition",
    frequency: "daily",
    targetCount: 1,
    unit: "meal",
    icon: "🥗",
    color: "#f59e0b",
    completions: buildCompletions(highConsistency),
    createdAt: "2025-02-01",
  },
];

export const DEFAULT_DAILY_LOGS: DailyLog[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - i);
  const date = d.toISOString().split("T")[0];
  const completedCount = Math.floor(Math.random() * 4) + 2;
  const completedHabits = DEFAULT_HABITS.slice(0, completedCount).map((h) => h.id);
  return {
    date,
    completedHabits,
    mood: (Math.floor(Math.random() * 3) + 3) as 1 | 2 | 3 | 4 | 5,
  };
});

export const DEFAULT_SETTINGS: UserSettings = {
  theme: "system",
  name: "Alex",
  reminderTime: "08:00",
  reducedMotion: false,
  highContrast: false,
  fontSize: "md",
};
