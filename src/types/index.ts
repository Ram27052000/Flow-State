export type HabitCategory =
  | "mobility"
  | "mindfulness"
  | "hydration"
  | "sleep"
  | "movement"
  | "nutrition";

export type HabitFrequency = "daily" | "weekly";

export interface Habit {
  id: string;
  name: string;
  description: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  targetCount: number; // reps, minutes, glasses, etc.
  unit: string;
  icon: string;
  color: string;
  completions: Record<string, boolean>; // ISO date string -> completed
  createdAt: string;
}

export interface DailyLog {
  date: string; // ISO date string
  completedHabits: string[]; // habit ids
  mood: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export interface WellnessSummary {
  totalHabits: number;
  completedToday: number;
  currentStreak: number;
  longestStreak: number;
  weeklyCompletionRate: number; // 0-100
  monthlyCompletionRate: number; // 0-100
}

export interface ChartDataPoint {
  day: string;
  completed: number;
  total: number;
  rate: number;
}

export interface UserSettings {
  theme: "light" | "dark" | "system";
  name: string;
  reminderTime: string;
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: "sm" | "md" | "lg";
}
