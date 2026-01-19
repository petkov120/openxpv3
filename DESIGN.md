# OpenXp Dashboard Design System

> A Duolingo-inspired learning dashboard with soft, friendly aesthetics and clear visual hierarchy.

---

## 🎨 Design Philosophy

### Core Principles
1. **Soft over sharp** - Subtle shadows, minimal borders, friendly rounded corners
2. **Hierarchy through scale** - Metrics dominate, labels whisper
3. **Warmth over cold** - Warm grays, approachable colors, rounded typography
4. **Clarity over cleverness** - Simple, direct, user-focused
5. **Polish through details** - Consistent spacing, thoughtful hover states, smooth transitions

---

## 🔤 Typography

### Font Family
- **Primary**: DM Sans (400, 500, 600, 700)
- Geometric, rounded, approachable - similar to Duolingo

### Type Scale
```css
/* Page Headers */
h1: text-2xl font-bold text-gray-900          /* 24px, 700 weight */

/* Card Titles */
h2: text-lg font-bold text-gray-900           /* 18px, 700 weight */

/* Metrics (Hero) */
.hero: text-5xl md:text-6xl font-black        /* 48-60px, 900 weight */

/* KPI Numbers */
.kpi: text-xl font-bold text-gray-900         /* 20px, 700 weight */

/* Body Text */
p: text-sm font-medium text-gray-500          /* 14px, 500 weight */

/* Labels */
.label: text-xs font-medium text-gray-500     /* 12px, 500 weight */

/* Micro Text */
.micro: text-xs text-gray-500                 /* 12px, 400 weight */
```

### Typography Rules
- **Letter spacing**: `-0.02em` for headers, `0` for body
- **Line height**: `1.3` for headers, `1.6` for body
- Use `font-bold` (700) for emphasis, not `font-semibold` (600)

---

## 🎨 Color Palette

### Brand Colors
```css
Primary (Purple):   #281266   /* hsl(256 70% 24%) */
Accent (Pink):      #FF007A   /* hsl(330 100% 50%) */
```

### Neutrals (Gray Scale)
```css
Gray 50:   #F9FAFB
Gray 100:  #F3F4F6
Gray 200:  #E5E7EB
Gray 400:  #9CA3AF
Gray 500:  #6B7280  /* Body text */
Gray 600:  #4B5563  /* Secondary text */
Gray 900:  #1C1C1C  /* Headings */
```

### Background
```css
Page Background:    #F8F9FA   /* Warm gray */
Card Background:    #FFFFFF   /* Pure white */
Inset Panel:        #F3F4F6   /* Gray-50 */
```

### Status Colors
```css
Success:   #58CC02   /* Green-600 */
Warning:   #F59E0B   /* Amber-500 */
Error:     #EF4444   /* Red-500 */
```

---

## 📦 Components

### Cards (SectionContainer)
```tsx
// Default card styling
rounded-2xl                              /* 16px radius */
bg-white                                 /* Pure white */
p-8                                      /* 32px padding */
shadow-[0_2px_8px_rgba(0,0,0,0.04)]    /* Soft shadow */
transition-all duration-200
hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]
```

**Rules:**
- NO borders (depth from shadows only)
- Moderate radius (16-20px, not 28px+)
- Consistent 32px padding
- Subtle hover (shadow increase only, no transform)

### Buttons

#### Primary Button (Duolingo-style)
```tsx
bg-primary
text-white
font-bold
rounded-2xl
px-6 py-3
shadow-[0_4px_0_rgba(0,0,0,0.1)]
active:shadow-[0_2px_0_rgba(0,0,0,0.1)]
active:translate-y-[2px]
```

#### Secondary Button
```tsx
bg-white
border border-gray-200
text-gray-900
hover:bg-gray-50
font-semibold
rounded-xl
```

#### Text Link
```tsx
text-sm font-medium
text-gray-600
hover:text-primary
transition-colors
// Add → arrow for "View all" style links
```

#### Icon Button
```tsx
h-9 w-9
rounded-lg
text-gray-400
hover:text-primary
hover:bg-gray-100
transition-all
```

### Badges & Pills

**Avoid `rounded-full` pills** - they look AI-generated

#### Badge (Standard)
```tsx
text-xs font-medium
px-2.5 py-1
rounded-lg                    /* Not rounded-full */
bg-gray-100
text-gray-700
border border-gray-200
```

#### Date Badge
```tsx
text-xs font-medium
px-2.5 py-1
rounded-lg
bg-white
text-gray-700
border border-gray-200
```

### Inset Panels
```tsx
bg-gray-50
rounded-2xl
p-3 or p-4
/* Use for lists, KPI strips, nested content */
```

---

## 📏 Spacing Scale

### Tailwind Spacing (rem/px)
```
2:  8px    /* Tight gaps */
3:  12px   /* Small gaps */
4:  16px   /* Default gaps */
6:  24px   /* Medium gaps */
8:  32px   /* Card padding */
12: 48px   /* Section spacing */
16: 64px   /* Large spacing */
20: 80px   /* XL spacing */
```

### Component Spacing
- **Card padding**: `p-8` (32px)
- **Card gaps**: `gap-6 lg:gap-8` (24-32px)
- **Section spacing**: `space-y-16 lg:space-y-20` (64-80px)
- **Title margin**: `mb-6` (24px)

---

## 🎭 Shadows & Elevation

### Shadow Scale
```css
/* Card default */
.shadow-soft:     0 2px 8px rgba(0, 0, 0, 0.04)

/* Card hover */
.shadow-soft-md:  0 4px 12px rgba(0, 0, 0, 0.08)

/* Elevated elements */
.shadow-soft-lg:  0 8px 24px rgba(0, 0, 0, 0.12)

/* Button press (Duolingo) */
.shadow-press:    0 4px 0 rgba(0, 0, 0, 0.1)
```

**Rules:**
- Use very low opacity (0.04-0.12)
- Avoid harsh dark shadows
- No box-shadow on borders

---

## 🔄 Transitions & Interactions

### Timing
```css
/* Fast micro-interactions */
duration-150     /* Buttons, links */

/* Standard UI */
duration-200     /* Cards, hovers */

/* Slower animations */
duration-300     /* Slides, reveals */
```

### Hover States
```css
/* Cards */
hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]

/* Buttons */
hover:bg-gray-100
hover:text-primary

/* Links */
hover:text-primary

/* No transforms on cards (just shadow) */
```

### Active States
```css
/* Buttons */
active:scale-95
active:translate-y-[2px]

/* Links */
active:opacity-80
```

---

## 📐 Layout Rules

### Grid System
```tsx
/* Dashboard layout */
grid grid-cols-1 lg:grid-cols-3
gap-16 lg:gap-20

/* Two-card row */
grid grid-cols-1 lg:grid-cols-2
gap-6 lg:gap-8
```

### Container
```tsx
max-w-[1800px]
mx-auto
p-16 lg:p-20
```

---

## ✅ Do's and Don'ts

### ✅ DO
- Use `font-bold` (700) for headings
- Use soft shadows (0.04-0.08 opacity)
- Use `rounded-2xl` (16px) for cards
- Use `gray-*` colors consistently
- Add arrow (→) to "View all" links
- Use `text-lg` or larger for card titles
- Use inset panels (`bg-gray-50`) for lists

### ❌ DON'T
- Use `font-semibold` (600) for headings
- Use harsh shadows or borders
- Use `rounded-[28px]` or larger
- Mix `slate-*` and `gray-*` colors
- Use generic "View all" without arrow
- Use `text-sm` for card titles
- Use rounded-full pills everywhere

---

## 🎯 Component Checklist

When creating new components, ensure:

- [ ] Uses DM Sans font
- [ ] Card has soft shadow (0.04 opacity)
- [ ] No visible borders (unless functional)
- [ ] Proper heading scale (text-lg+ for titles)
- [ ] Consistent spacing (p-8, gap-6, etc.)
- [ ] Gray-scale colors (not slate)
- [ ] Proper hover states
- [ ] Smooth transitions (200ms)
- [ ] Bold headings (font-bold, not semibold)
- [ ] No AI-looking pills (use rounded-lg)

---

## 📚 Reference

Inspired by:
- **Duolingo** - Soft shadows, friendly colors, bold typography
- **Linear** - Clean hierarchy, subtle interactions
- **Stripe** - Professional polish, clear spacing
- **Notion** - Readable typography, gentle colors

---

## 🔧 Implementation Notes

### CSS Variables
Located in `app/globals.css`:
- Use `--background`, `--foreground`, `--primary`, `--accent`
- Gray scale uses Tailwind defaults
- Border radius: `--radius: 1rem` (16px)

### Component Structure
```
components/
  ui/
    section-container.tsx    # Base card wrapper
    button.tsx              # Button variants
  home/
    weekly-activity-card.tsx
    time-stats-card.tsx
    leaderboard-card.tsx
    upcoming-exams.tsx
    profile-card.tsx
  shared/
    header.tsx
    sidebar.tsx
    dashboard-layout.tsx
```

### Key Files
- `app/globals.css` - Design tokens, utilities
- `app/layout.tsx` - Font configuration
- `tailwind.config.ts` - Extended spacing, colors
- `components/ui/section-container.tsx` - Card base

---

**Last Updated**: January 2026  
**Version**: 1.0  
**Maintainer**: Design with AI Team

