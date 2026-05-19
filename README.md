# FlowState — Wellness & Mobility Tracker

A calm, minimalist, accessibility-aware wellness application focused on sustainable routines, mobility tracking, and low cognitive load.

Built as a portfolio project demonstrating UX-focused frontend architecture and modern React patterns.

![FlowState](./public/preview.png)

---

## ✨ Design Philosophy

**Inspired by:** Apple Health, Linear, Headspace, Notion, Fitbit

- **Minimalist** — Clean interfaces with generous whitespace
- **Premium SaaS Feel** — Subtle shadows, refined typography, soft color palette
- **Calm & Focused** — Low cognitive load, clear visual hierarchy
- **Accessibility-Aware** — High contrast mode, reduced motion, font sizing
- **Mobile-First** — Bottom navigation for thumb zones, responsive layouts

---

## 🏗️ Architecture

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard (Today)
│   ├── habits/            # Habit management
│   ├── stats/             # Progress analytics
│   └── settings/          # User preferences
├── components/
│   ├── ui/                # Primitive components (Button, Card, Progress, etc.)
│   ├── layout/            # Shell, Navigation, Header
│   ├── dashboard/         # StatsOverview, TodaysHabits, WeeklyChart
│   ├── habits/            # HabitCard, AddHabitForm
│   ├── stats/             # DetailedStats, charts
│   ├── settings/          # SettingsPanel
│   └── providers/         # ThemeProvider
├── context/               # React Context (AppContext)
├── lib/                   # Utilities (mockData, utils)
└── types/                 # TypeScript types
```

---

## 🎨 Design System

### Color Variables (CSS Custom Properties)

| Variable | Light | Dark |
|----------|-------|------|
| `--color-background` | Nearly white | Deep charcoal |
| `--color-primary` | Calm blue | Brighter blue |
| `--color-success` | Soft green | — |
| `--color-muted` | Light gray | Dark gray |

### Components

- **Card** — Subtle shadows, rounded corners, semantic sections
- **Button** — Multiple variants (default, secondary, outline, ghost, destructive)
- **Progress** — Linear and circular variants with smooth animations
- **Toggle** — Accessible switch with clear on/off states
- **Badge** — Category indicators with semantic colors

---

## 📱 Pages

### 1. Dashboard (Today)
- Personalized greeting with user's name
- Quick stats grid (Today's progress, streak, weekly rate, total habits)
- Today's habits with interactive completion toggles
- Weekly progress chart (7-day trend)

### 2. Habits
- Full habit management
- Add new habits with category selection and presets
- Detailed habit cards with 7-day history view
- Delete functionality with hover reveal

### 3. Progress (Stats)
- Summary statistics cards
- 7-day trend area chart
- Category breakdown bar chart
- Individual habit performance list

### 4. Settings
- Profile customization (name, reminder time)
- Theme selection (Light, Dark, System)
- Font size preferences (Small, Medium, Large)
- Accessibility toggles (Reduce Motion, High Contrast)
- Data reset functionality

---

## ♿ Accessibility Features

- **Semantic HTML** — Proper heading hierarchy, landmarks, ARIA labels
- **Keyboard Navigation** — All interactive elements focusable
- **Focus Indicators** — Clear visible focus rings
- **Reduced Motion** — Respects `prefers-reduced-motion` + manual toggle
- **High Contrast Mode** — Increased color contrast for visibility
- **Font Sizing** — Adjustable text size (Small/Medium/Large)
- **Color Contrast** — WCAG AA compliant color combinations

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Custom (shadcn/ui patterns)
- **Charts:** Recharts
- **Animations:** Framer Motion (minimal)
- **Theming:** next-themes
- **Icons:** Lucide React
- **Storage:** Local Storage (mock data)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/app/globals.css` | Design system tokens & theme |
| `src/context/AppContext.tsx` | Global state management |
| `src/lib/mockData.ts` | Seed data for habits and settings |
| `src/types/index.ts` | TypeScript type definitions |

---

## 🎯 UX Decisions

### Why Bottom Navigation on Mobile?
- Optimized for thumb-zone interaction
- Common pattern in wellness/health apps
- Reduces reach distance for primary actions

### Why Cards for Content Grouping?
- Creates visual separation without heavy dividers
- Subtle shadows add depth cues
- Natural container for related information

### Why Emoji Icons for Habits?
- Universal recognition
- Adds personality without visual complexity
- Customizable by users in future iterations

### Why Circular Progress for Today's Completion?
- Provides immediate visual feedback
- Gamification element for motivation
- Compact representation of progress

---

## 📄 License

MIT — Built for educational and portfolio purposes.

---

<div align="center">
  <strong>FlowState</strong> — Sustainable wellness tracking, beautifully simple.
</div>
