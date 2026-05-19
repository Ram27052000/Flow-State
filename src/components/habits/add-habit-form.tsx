"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HabitCategory, HabitFrequency } from "@/types";

/* ═══════════════════════════════════════════════════════════════════════════
   Add Habit Form Component

   UX Rationale:
   - Progressive disclosure (form shows on demand)
   - Minimal required fields reduce friction
   - Category selection with visual icons
   - Preset suggestions speed up input
   - Clear cancel/submit actions
   ═══════════════════════════════════════════════════════════════════════════ */

const CATEGORIES: { value: HabitCategory; label: string; icon: string }[] = [
  { value: "mobility", label: "Mobility", icon: "🌅" },
  { value: "mindfulness", label: "Mindfulness", icon: "🌬️" },
  { value: "hydration", label: "Hydration", icon: "💧" },
  { value: "movement", label: "Movement", icon: "🚶" },
  { value: "sleep", label: "Sleep", icon: "🌙" },
  { value: "nutrition", label: "Nutrition", icon: "🥗" },
];

const PRESETS = [
  { name: "Morning Stretch", category: "mobility" as const, targetCount: 10, unit: "min", icon: "🧘" },
  { name: "Deep Breathing", category: "mindfulness" as const, targetCount: 5, unit: "min", icon: "🌬️" },
  { name: "Water Intake", category: "hydration" as const, targetCount: 8, unit: "glasses", icon: "💧" },
  { name: "Evening Walk", category: "movement" as const, targetCount: 20, unit: "min", icon: "🚶" },
  { name: "Screen-Free Time", category: "sleep" as const, targetCount: 30, unit: "min", icon: "📵" },
];

const CATEGORY_COLORS: Record<HabitCategory, string> = {
  mobility: "#f97316",
  mindfulness: "#8b5cf6",
  hydration: "#0ea5e9",
  movement: "#22c55e",
  sleep: "#6366f1",
  nutrition: "#f59e0b",
};

export function AddHabitForm() {
  const { addHabit } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<HabitCategory>("mobility");
  const [targetCount, setTargetCount] = useState(10);
  const [unit, setUnit] = useState("min");
  const [icon, setIcon] = useState("✨");

  const resetForm = () => {
    setName("");
    setDescription("");
    setCategory("mobility");
    setTargetCount(10);
    setUnit("min");
    setIcon("✨");
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addHabit({
      name: name.trim(),
      description: description.trim() || `Daily ${name.toLowerCase()} practice`,
      category,
      frequency: "daily" as HabitFrequency,
      targetCount,
      unit,
      icon,
      color: CATEGORY_COLORS[category],
    });

    resetForm();
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setName(preset.name);
    setCategory(preset.category);
    setTargetCount(preset.targetCount);
    setUnit(preset.unit);
    setIcon(preset.icon);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full gap-2"
        variant="outline"
      >
        <Plus className="w-4 h-4" />
        Add New Habit
      </Button>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">New Habit</CardTitle>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={resetForm}
            aria-label="Cancel"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {/* Quick Presets */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Quick add:</p>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => applyPreset(preset)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted hover:bg-muted/80 text-xs transition-colors"
              >
                <span>{preset.icon}</span>
                <span>{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="habit-name" className="text-xs font-medium text-muted-foreground block mb-1.5">
              Habit Name
            </label>
            <input
              id="habit-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Morning Yoga"
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="habit-description" className="text-xs font-medium text-muted-foreground block mb-1.5">
              Description (optional)
            </label>
            <input
              id="habit-description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description"
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Category */}
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1.5">
              Category
            </p>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => {
                    setCategory(cat.value);
                    setIcon(cat.icon);
                  }}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg border text-xs transition-all",
                    category === cat.value
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border hover:border-muted-foreground/30"
                  )}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Target */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="target-count" className="text-xs font-medium text-muted-foreground block mb-1.5">
                Target
              </label>
              <input
                id="target-count"
                type="number"
                min="1"
                value={targetCount}
                onChange={(e) => setTargetCount(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label htmlFor="target-unit" className="text-xs font-medium text-muted-foreground block mb-1.5">
                Unit
              </label>
              <select
                id="target-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="min">minutes</option>
                <option value="times">times</option>
                <option value="glasses">glasses</option>
                <option value="pages">pages</option>
                <option value="steps">steps</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={resetForm} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Habit
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

