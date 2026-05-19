"use client";

import { Header } from "@/components/layout";
import { SettingsPanel } from "@/components/settings";

/* ═══════════════════════════════════════════════════════════════════════════
   Settings Page

   UX Rationale:
   - Grouped settings by category for scannability
   - Accessibility features prominently featured
   - Clear labels with descriptions for context
   - Visual toggles for binary choices
   - Segmented controls for theme selection
   ═══════════════════════════════════════════════════════════════════════════ */

export default function SettingsPage() {
  return (
    <>
      <Header
        title="Settings"
        subtitle="Customize your FlowState experience"
      />

      <SettingsPanel />
    </>
  );
}

