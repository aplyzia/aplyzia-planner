# Brand Guidelines
## Smart Digital Planner

**Version:** 1.0  
**Date:** February 6, 2025  
**Status:** Active

---

## 1. Brand Overview

### 1.1 Brand Personality

The Smart Digital Planner is **warm, minimal, and intentional**. It blends the tactile feel of a premium paper planner with the intelligence of a modern digital tool. Every design decision should feel like picking up a beautifully crafted notebook — calm, focused, and quietly luxurious.

**Brand Keywords:** Warm · Minimal · Intentional · Premium · Calm · Focused · Analog-Inspired · Intelligent

### 1.2 Design Philosophy

- **Paper-first aesthetic** — The app should feel like a high-end physical planner, not a typical productivity SaaS tool
- **Warmth over sterility** — Cream tones instead of cold whites; organic spacing over rigid grids
- **Quiet intelligence** — Smart features are surfaced gently, never shouting for attention
- **Intentional whitespace** — Generous breathing room signals premium craftsmanship
- **Consistency across views** — Daily, weekly, monthly, and yearly views share a unified visual language

---

## 2. Color Palette

### 2.1 Core Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Canvas** | Warm Cream | `#F7F3EB` | Primary background for all planner pages |
| **Surface** | Soft Ivory | `#FAFAF5` | App chrome, sidebar, toolbar backgrounds |
| **Text Primary** | Near Black | `#1A1A1A` | Headers, day names, section titles |
| **Text Secondary** | Dark Gray | `#6B6B6B` | Subtitles, helper text ("Most important tasks.") |
| **Text Tertiary** | Medium Gray | `#9A9A9A` | Timestamps, page numbers, placeholders |

### 2.2 Line & Border Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Grid Lines** | Warm Tan | `#E8E2D6` | Notes grid, calendar grid borders |
| **Rule Lines** | Light Warm Gray | `#E0DAD0` | Horizontal ruled lines in task/note areas |
| **Light Rules** | Faint Cream | `#EDE8DF` | Lighter variant for secondary lines |
| **Dividers** | Subtle Separator | `#D8D2C8` | Section dividers, sidebar separators |

### 2.3 Interactive & Accent Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Active State** | Soft Black | `#2A2A2A` | Active sidebar item, selected states |
| **Checkbox Fill** | Dark Charcoal | `#333333` | Completed checkbox fills |
| **Smiley Icon** | Medium Gray | `#888888` | Action List emoji icon |
| **Week Selector** | Warm Gray | `#A8A8A8` | W01–W04 week pills (active) |

### 2.4 Alternate Theme (Green/Orange Accent)

For seasonal or premium theme variants:

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Accent Primary** | Olive Green | `#5B7A3D` | Sidebar active pills, month labels |
| **Accent Secondary** | Warm Coral | `#E8845C` | Week number pills (WK1–WK4), highlights |
| **Accent Background** | Warm Linen | `#F5F0E6` | Alternate canvas background |
| **Quote Text** | Olive Green | `#5B7A3D` | Motivational quotes |

### 2.5 Color Usage Rules

1. **Never use pure white (`#FFFFFF`)** as a background — always warm cream tones
2. **Never use pure black (`#000000`)** for text — use near-black `#1A1A1A`
3. **Lines should be barely visible** — they guide the eye without competing with content
4. **Color accents are rare and intentional** — the default palette is almost entirely monochrome
5. **Maintain warmth** — all grays skew warm (yellowish undertone), never cool/blue

---

## 3. Typography

### 3.1 Type Scale

| Level | Style | Size | Weight | Tracking | Usage |
|-------|-------|------|--------|----------|-------|
| **Display** | Sans-serif | 28–32pt | Bold (700) | +2% | Day name ("MONDAY") |
| **Date** | Sans-serif | 28–32pt | Regular (400) | Normal | Date number ("01/01") |
| **Section Header** | Sans-serif | 14–16pt | Bold (700) | +8% wide | "FOCUS POINTS", "ACTION LIST", "NOTES" |
| **Subtitle** | Sans-serif | 11–12pt | Regular (400) | Normal | "Most important tasks." |
| **Body** | Sans-serif | 13–14pt | Regular (400) | Normal | Task text, note content |
| **Caption** | Sans-serif | 10–11pt | Regular (400) | Normal | Timestamps, helper text |
| **Sidebar** | Sans-serif | 11–12pt | Medium (500) | +2% | Month abbreviations (JAN, FEB) |

### 3.2 Font Families

**Primary:** System sans-serif stack
```
font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif;
```

**Recommended web/custom font:** Inter or DM Sans for their clean, geometric feel that matches the planner aesthetic.

**Fallback:** Helvetica Neue → Arial → system sans-serif

### 3.3 Typography Rules

1. **Section headers are ALWAYS uppercase** with wide letter-spacing (+8% or `letter-spacing: 0.08em`)
2. **Day names are ALWAYS uppercase and bold** — "MONDAY", "TUESDAY", etc.
3. **Date numbers are regular weight** next to bold day names — creating a clear hierarchy: **MONDAY** 01/01
4. **Subtitles are sentence case** and regular weight — "Most important tasks."
5. **No italic text** in the planner interface — use weight changes for emphasis
6. **Monospaced numerals** for time blocks and dates to maintain alignment

### 3.4 Header Hierarchy Examples

```
MONDAY 01/01                    ← Display bold + Display regular
FOCUS POINTS                    ← Section header (uppercase, tracked)
  Most important tasks.         ← Subtitle (sentence case, lighter)
ACTION LIST ☺                   ← Section header + icon
TIME BLOCK                      ← Section header
NOTES                           ← Section header
TODAY'S WIN                     ← Section header
FOCUS WEEK 01                   ← Display bold + Display regular
```

---

## 4. Layout System

### 4.1 Page Structure

All planner pages share a consistent spatial framework:

```
┌──────────────────────────────────────────────────────┐
│  Toolbar (centered icons)                     Search │
├────┬─────────────────────────────────────────────────┤
│    │  Page Header (Day + Date)          Right Panel  │
│ S  │                                                 │
│ I  │  Left Column        Center Column   Right Col   │
│ D  │  (Focus Points)     (Action List)   (Notes)     │
│ E  │                                                 │
│ B  │                                                 │
│ A  │  Bottom Left         Bottom Center  Bottom Right│
│ R  │  (Time Block)        (continued)    (Today's Win│
│    │                                                 │
└────┴─────────────────────────────────────────────────┘
```

### 4.2 Sidebar Navigation

**Structure:**
- Fixed left sidebar, ~60px wide
- Vertically stacked navigation items
- Content: `12` (yearly) → `JAN`–`DEC` (months) → `NOTE` (notes section)
- Active month highlighted with subtle background or bold weight
- Week sub-navigation (W01–W04) appears as pills when month is expanded

**Spacing:**
- Items vertically centered within ~54px row height
- Subtle separator lines between items
- Sidebar has a faint right border separating it from content

### 4.3 Toolbar

**Structure:**
- Horizontally centered, ~5–6 icon toolbar
- Icons: Image (landscape), Pen (stylus), Text (T in box), Layout (grid), Crop/Frame, [optional: Export/Share]
- Line-weight icons, consistent 24×24px or 28×28px
- Neutral dark gray, no fills

**Positioning:**
- Top center of screen
- Home icon (house outline) top-left
- Undo/Redo arrows below home icon or inline
- Search icon (magnifying glass) top-right

### 4.4 Grid & Spacing

| Element | Value |
|---------|-------|
| Page margin (outer) | 24–32px |
| Sidebar width | 56–64px |
| Section gap (vertical) | 24–32px |
| Column gap | 20–24px |
| Line height (ruled lines) | 32–40px |
| Checkbox size | 20×20px |
| Notes grid cell | ~40×40px |
| Corner radius (page card) | 12–16px |

### 4.5 Daily View Layout

**Three-column structure:**

| Column | Width | Sections |
|--------|-------|----------|
| Left (~25%) | ~280px | Focus Points (7 rows with checkboxes) + Time Block (7 rows, 2-col) |
| Center (~30%) | ~320px | Action List (14+ rows with checkboxes) |
| Right (~45%) | ~480px | Notes (grid area, top) + Today's Win (3 lines, bottom) |

**Focus Points section:**
- Bold header "FOCUS POINTS" + subtitle "Most important tasks."
- 7 ruled rows with small square checkboxes on the left
- Checkbox: 16×16px, thin border, left-aligned

**Action List section:**
- Bold header "ACTION LIST" + smiley icon (☺)
- 14+ ruled rows with square checkboxes
- Extends full height of the column

**Notes section:**
- Bold header "NOTES"
- Square grid pattern (graph paper style)
- Grid lines in faint warm tan
- Bordered rectangle

**Time Block section:**
- Bold header "TIME BLOCK"
- Two-column layout (time | activity)
- 7 rows with ruled lines
- Below Focus Points

**Today's Win section:**
- Bold header "TODAY'S WIN"
- 3 ruled lines for writing
- Bottom of right column

### 4.6 Weekly View Layout

**Focus Week format:**

- Header: "FOCUS WEEK" (bold) + week number ("01")
- 7 columns: Monday–Sunday with date numbers (e.g., "30 MONDAY")
- Top half: open task/note area per day (~5 rows each)
- Bottom half: time-blocked schedule (01, 03, 05, 07, 09, 11, 01 = hours)
- Week selector pills (W01–W04) appear as overlay from sidebar

### 4.7 Monthly View Layout

- Standard calendar grid: 7 columns (Monday–Sunday) × 5 rows
- Day headers: uppercase day names centered
- Each cell: generous space for handwritten entries
- Minimal borders, warm tan grid lines

### 4.8 Yearly View Layout

- All 12 months displayed as mini calendar grids (4×3 arrangement)
- Each mini calendar: Sun–Sat columns, standard week rows
- Month names in uppercase above each grid
- Current month dates in dark text, overflow dates in lighter gray/red
- No interactivity in mini calendars — purely reference

---

## 5. Iconography

### 5.1 Icon Style

- **Style:** Outlined / line-weight (not filled)
- **Stroke:** 1.5–2px consistent stroke weight
- **Size:** 24×24px base, 28×28px for toolbar
- **Color:** `#1A1A1A` (near-black), no color fills
- **Corners:** Slightly rounded (2px radius on corners)

### 5.2 Core Icons

| Icon | Description | Usage |
|------|-------------|-------|
| 🏠 (outline) | House outline | Home / navigation |
| ↩ ↪ | Curved arrows | Undo / Redo |
| 🖼 (outline) | Landscape frame | Image insert |
| ✏️ (outline) | Angled pen | Stylus / handwriting mode |
| [T] | T inside rounded square | Text mode |
| ⊞ (outline) | Grid/layout squares | Layout / template selector |
| ⌜⌟ | Corner brackets | Crop / frame tool |
| 📤 (outline) | Box with up arrow | Export / share (optional 6th icon) |
| 🔍 | Magnifying glass | Search |
| ☺ | Simple smiley | Action List decoration |

### 5.3 Icon Rules

1. All toolbar icons must have identical visual weight
2. No filled icons in the toolbar — outline only
3. Icons should be recognizable at 24px without labels
4. Active tool state: slightly thicker stroke or subtle background highlight
5. No color in icons — monochrome only

---

## 6. Component Patterns

### 6.1 Checkboxes

**Square checkbox (Focus Points / Action List):**
- Size: 16–20px
- Border: 1.5px, `#D8D2C8`
- Fill (unchecked): transparent
- Fill (checked): `#333333` with white checkmark
- Corner radius: 2px

**Circle checkbox (Daily Big 3 / competitor-inspired):**
- Size: 24–28px
- Border: 1.5px, `#C8C2B8`
- Fill (unchecked): transparent
- Fill (checked): `#333333` with white checkmark
- Used for priority/highlight tasks

### 6.2 Ruled Lines

- Stroke: 0.5–1px
- Color: `#E0DAD0` (standard) or `#EDE8DF` (light variant)
- Extend full width of their container
- Consistent vertical spacing (32–40px apart)
- Dotted variant available for secondary grids (weekly view)

### 6.3 Section Headers

```
SECTION NAME    [optional subtitle or icon]
─────────────────────────────────────────
```

- Uppercase, bold, tracked
- Optional subtitle in regular weight, lighter color
- No underline — content starts directly below
- 8–12px gap between header and first content line

### 6.4 Cards / Page Container

- Background: `#F7F3EB` (warm cream)
- Border: none (or 1px `#E8E2D6` very subtle)
- Corner radius: 12–16px
- Shadow: none or very subtle (`0 1px 3px rgba(0,0,0,0.04)`)
- The page itself feels like a physical planner page sitting on the surface

### 6.5 Sidebar Items

```
[ 12  ]     ← Yearly overview (number)
[ JAN ]     ← Month abbreviation
[ FEB ]
  ...
[ DEC ]
[ NOTE]     ← Notes section
```

- Text centered in ~56×54px cells
- Active: bold weight or subtle background
- Week pills (W01–W04): rounded rectangle, gray fill `#A8A8A8`, white text
- Separator lines between months: faint `#E8E2D6`

---

## 7. Interaction Patterns

### 7.1 Task Status System

Inspired by competitive analysis (Full Focus Planner methodology):

| Symbol | Meaning | Visual |
|--------|---------|--------|
| ☐ | To Do | Empty checkbox |
| ✓ | Done | Filled checkbox with checkmark |
| ↘ | Delegate | Arrow pointing down-right |
| → | Defer | Right arrow |
| ✕ | Delete | X mark |
| ★ | Important | Star (filled) |
| ? | Question | Question mark |
| / | Waiting | Forward slash |

### 7.2 Ritual Checkboxes (Daily View)

Optional ritual tracker at top of daily page:
- Morning Ritual ○
- Evening Ritual ○
- Workday Startup Ritual ○
- Workday Shutdown Ritual ○

Small circle checkboxes, grouped in top-right of daily header.

### 7.3 Weekly Preview Components

- **After-Action Review** — 3 lines for biggest wins
- **Weekly Big 3** — 3 circle checkboxes with priority tasks
- **Rejuvenation** — 3 boxes for self-care commitments
- **Habit Tracker** — Grid (rows: habits × columns: days 1–7)
- **Review & Overview** — Checkboxes for Mission & Values, Projects, Goals, Calendar, Open Tasks, Daily Notes
- **Professional / Personal** — Two-column upcoming commitments

### 7.4 Goal Detail Components

- **Life Categories** — Radio buttons: Body, Mind, Spirit, Love, Family, Community, Money, Work, Hobbies
- **Goal Statement** — SMARTER Goal text area
- **Goal Type** — Radio: Achievement Goal / Habit Goal
- **Key Motivations** — 4 ruled lines
- **Next Steps** — 5 ruled lines with vertical checkbox column
- **Celebration** — 2 ruled lines
- **Goal Progress** — Horizontal bar (0%–100%)
- **StreakTracker™** — Grid: 3 months × 31 days

---

## 8. Motion & Transitions

### 8.1 Principles

- **Subtle and smooth** — no flashy animations
- **Paper-inspired** — transitions should feel like turning a page
- **Performance-first** — 60fps minimum, 120fps on ProMotion

### 8.2 Standard Transitions

| Action | Animation | Duration | Easing |
|--------|-----------|----------|--------|
| View switch (daily → weekly) | Crossfade | 250ms | ease-in-out |
| Sidebar month expand | Slide down | 200ms | ease-out |
| Page navigation (swipe) | Horizontal slide | 300ms | spring(0.7) |
| Handwriting → typed text | Fade out ink, fade in text | 500ms | ease-in-out |
| Checkbox completion | Scale bounce | 150ms | spring(0.5) |
| Prompt appearance | Slide up + fade | 250ms | ease-out |
| Tooltip / hover | Fade in | 150ms | ease-in |

---

## 9. Accessibility

### 9.1 Contrast Requirements

- All text meets WCAG AA contrast ratios (4.5:1 for body, 3:1 for large text)
- Primary text `#1A1A1A` on `#F7F3EB` = ~14:1 contrast ratio ✓
- Secondary text `#6B6B6B` on `#F7F3EB` = ~5.2:1 contrast ratio ✓
- Grid lines are decorative and do not need to meet contrast requirements

### 9.2 Touch Targets

- Minimum touch target: 44×44px (Apple HIG)
- Checkboxes: visual size 16–20px, touch target 44×44px
- Sidebar items: full-width tap area, 54px height minimum
- Toolbar icons: 44×44px minimum tap area with adequate spacing

### 9.3 Text Sizing

- Support Dynamic Type / system font scaling
- Minimum body text: 13pt
- All text should remain legible up to 200% zoom

---

## 10. Do's and Don'ts

### ✅ Do

- Use warm, cream-based backgrounds
- Keep the UI sparse and breathable
- Let content be the focus, not chrome
- Use uppercase + tracking for section headers
- Make lines subtle — they should guide, not dominate
- Design as if this is a premium physical product

### ❌ Don't

- Use cold whites or blues for backgrounds
- Add drop shadows or gradients to UI elements
- Use colored icons in the toolbar
- Use more than 2 font weights on a single page
- Crowd sections together — generous spacing is essential
- Use rounded, bubbly UI elements — keep it refined and angular
- Add decorative illustrations or mascots

---

## 11. File Naming & Assets

### 11.1 Screen Naming Convention

```
[view]-[variant]-[version].[ext]

Examples:
daily-default-v8.png
weekly-focus-v3.png
monthly-calendar-v1.png
yearly-overview-v1.png
goal-detail-v2.png
weekly-preview-v1.png
```

### 11.2 Design Token Format

```json
{
  "color": {
    "canvas": "#F7F3EB",
    "surface": "#FAFAF5",
    "text-primary": "#1A1A1A",
    "text-secondary": "#6B6B6B",
    "text-tertiary": "#9A9A9A",
    "line-grid": "#E8E2D6",
    "line-rule": "#E0DAD0",
    "line-light": "#EDE8DF",
    "divider": "#D8D2C8",
    "checkbox-fill": "#333333",
    "accent-green": "#5B7A3D",
    "accent-coral": "#E8845C"
  },
  "spacing": {
    "page-margin": "24px",
    "section-gap": "28px",
    "column-gap": "22px",
    "line-height": "36px",
    "sidebar-width": "60px"
  },
  "radius": {
    "page": "14px",
    "checkbox": "2px",
    "pill": "8px"
  },
  "typography": {
    "display-size": "30px",
    "header-size": "15px",
    "header-tracking": "0.08em",
    "body-size": "14px",
    "caption-size": "11px"
  }
}
```

---

**Document Version**: 1.0  
**Last Updated**: February 6, 2025  
**Owner**: Design Team  
**Status**: Active

---

*These guidelines ensure visual consistency across all views and platforms of the Smart Digital Planner. Every design decision should reinforce the feeling of a premium, paper-inspired planning experience with quiet digital intelligence.*
