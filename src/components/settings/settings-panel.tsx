"use client";

import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Monitor, Type, Eye, Zap, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserSettings } from "@/types";

export function SettingsPanel() {
  const { settings, updateSettings } = useApp();
  const { user } = useAuth();

  const themes: {
    value: UserSettings["theme"];
    label: string;
    icon: React.ElementType;
  }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

  const fontSizes: { value: UserSettings["fontSize"]; label: string }[] = [
    { value: "sm", label: "Small" },
    { value: "md", label: "Medium" },
    { value: "lg", label: "Large" },
  ];

  const handleReset = () => {
    if (typeof window !== "undefined") {
      const prefix = user?.email ? `fs_${user.email}_` : "fs_";
      localStorage.removeItem(`${prefix}habits`);
      localStorage.removeItem(`${prefix}logs`);
      localStorage.removeItem(`${prefix}settings`);
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">
                {settings.name.charAt(0).toUpperCase()}
              </span>
            </div>
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label
              htmlFor="display-name"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Display Name
            </label>
            <input
              id="display-name"
              type="text"
              value={settings.name}
              onChange={(e) => updateSettings({ name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="reminder-time"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Daily Reminder Time
            </label>
            <input
              id="reminder-time"
              type="time"
              value={settings.reminderTime}
              onChange={(e) => updateSettings({ reminderTime: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Notifications are not implemented in this prototype.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Appearance</CardTitle>
          <CardDescription>
            Customize how FlowState looks on your device
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme */}
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Theme
            </p>
            <div className="grid grid-cols-3 gap-2">
              {themes.map((theme) => (
                <button
                  key={theme.value}
                  onClick={() => updateSettings({ theme: theme.value })}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all",
                    settings.theme === theme.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground/30"
                  )}
                >
                  <theme.icon
                    className={cn(
                      "w-5 h-5",
                      settings.theme === theme.value
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  />
                  <span className="text-xs font-medium">{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Font Size */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Type className="w-4 h-4 text-muted-foreground" />
              <p className="text-xs font-medium text-muted-foreground">
                Font Size
              </p>
            </div>
            <div className="flex gap-2">
              {fontSizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() => updateSettings({ fontSize: size.value })}
                  className={cn(
                    "flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-all",
                    settings.fontSize === size.value
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border hover:border-muted-foreground/30"
                  )}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Accessibility</CardTitle>
          <CardDescription>Make FlowState work better for you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                <Zap className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Reduce Motion</p>
                <p className="text-xs text-muted-foreground">
                  Minimize animations and transitions
                </p>
              </div>
            </div>
            <Toggle
              checked={settings.reducedMotion}
              onChange={(e) =>
                updateSettings({ reducedMotion: e.target.checked })
              }
              aria-label="Toggle reduced motion"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                <Eye className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">High Contrast</p>
                <p className="text-xs text-muted-foreground">
                  Increase color contrast for visibility
                </p>
              </div>
            </div>
            <Toggle
              checked={settings.highContrast}
              onChange={(e) =>
                updateSettings({ highContrast: e.target.checked })
              }
              aria-label="Toggle high contrast"
            />
          </div>
        </CardContent>
      </Card>

      {/* Data */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Data</CardTitle>
          <CardDescription>Manage your FlowState data</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={handleReset}
            className="w-full gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset All Data
          </Button>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            This will delete all habits, logs, and settings.
          </p>
        </CardContent>
      </Card>

      {/* About */}
      <Card variant="ghost">
        <CardContent className="p-4 text-center">
          <p className="text-sm font-medium">FlowState</p>
          <p className="text-xs text-muted-foreground mt-1">
            A wellness tracking prototype
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js, Tailwind CSS, and shadcn/ui patterns
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

