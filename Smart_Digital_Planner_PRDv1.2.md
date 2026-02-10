# Product Requirements Document (PRD)
## Smart Digital Planner with Multi-View Sync, Handwriting Recognition & Intelligent Reminders

**Version:** 3.0  
**Date:** February 6, 2025  
**Status:** Final - Approved for Development (Updated with UI Specifications & Competitive Insights)  
**Owner:** Product Team  
**Contributors:** Engineering, Design, User Research, Data Science

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Product Goals & Success Metrics](#product-goals--success-metrics)
3. [User Stories & Use Cases](#user-stories--use-cases)
4. [Functional Requirements](#functional-requirements)
5. [Non-Functional Requirements](#non-functional-requirements)
6. [Technical Architecture](#technical-architecture)
7. [UI Layout Specifications](#ui-layout-specifications)
8. [Navigation & Information Architecture](#navigation--information-architecture)
9. [Goal Setting & Review System](#goal-setting--review-system)
10. [Development Phases & Timeline](#development-phases--timeline)
11. [Success Criteria & Launch Readiness](#success-criteria--launch-readiness)
12. [Risks & Mitigations](#risks--mitigations)
13. [Future Enhancements](#future-enhancements)
14. [Competitive Analysis](#competitive-analysis)
15. [Metrics & Analytics](#metrics--analytics)
16. [Appendices](#appendices)

---

## 1. Executive Summary

### 1.1 Product Vision

A next-generation digital planner that combines the rich, expressive writing experience of GoodNotes with intelligent multi-view synchronization, a revolutionary "smart typist" feature with flexible text placement, automatic date/time recognition with intelligent reminders, seamless content propagation across all views, and proactive task management that thinks ahead for you.

**Users can:**
- Place text boxes wherever they want their typed text to appear, then write anywhere on the canvas
- Write dates naturally ("March 20", "tomorrow", "next Friday") and have content automatically route to the right day
- Write times naturally ("2pm", "afternoon") and receive intelligent reminder prompts
- Star any content from daily tasks to automatically surface it in weekly and monthly views
- Complete tasks by tapping, crossing out, or drawing checkmarks
- Never manually copy, paste, or navigate to add future-dated content

### 1.2 The "Smart Typist" + "Date Intelligence" + "Smart Reminders" Difference

**Smart Typist:** Place a text box where you want final typed text, write anywhere—even in a dedicated scratch area—and your messy handwriting instantly transforms into beautifully formatted typed text that appears in your chosen location.

**Date Intelligence:** Write "March 20 - Team meeting" anywhere, and the app recognizes the date, prompts you to route it to March 20 across your chosen views, and makes it appear there instantly—no navigation, no copying.

**Smart Reminders:** Write "March 20, 2pm - Doctor appointment" and receive an intelligent prompt to set reminders (15 min before, 1 hour before, 1 day before, custom) ensuring you never miss important events.

**Content Propagation:** Write once in any view (monthly, weekly, daily) and content flows automatically to all relevant views based on dates, starring choices, and organizational hierarchy.

### 1.3 Target Users

- Digital planning enthusiasts who value aesthetics and automation
- Busy professionals who plan ahead and write future-dated tasks frequently
- Users frustrated by manually navigating to specific dates to add future events
- Students managing assignments with due dates across different time horizons
- Project managers who plan at multiple levels (monthly goals → weekly tasks → daily actions)
- International travelers who need stable calendars across time zones
- Anyone who wants to write messily but present cleanly across all views
- People who want planning automation without losing creative control

### 1.4 Core Value Proposition

**"Write dates naturally, content routes automatically, get reminded intelligently, write once visible everywhere, place text anywhere, complete tasks your way, never lose track of anything"**

Experience revolutionary intelligence: write "March 20, 2pm - Meeting" anywhere, and the app:
1. Recognizes the date and time instantly
2. Prompts you to route it to March 20 across chosen views
3. Offers intelligent reminder options (15 min before, 1 hour before, etc.)
4. Makes it appear on the right day with reminders scheduled
5. All with one tap—no manual navigation, no copying, no separate reminder app

---

## 2. Product Goals & Success Metrics

### 2.1 Primary Goals

1. Enable intelligent date recognition from handwritten and typed text (95%+ accuracy)
2. Enable intelligent time recognition with automatic reminder prompts (95%+ accuracy)
3. Automatically prompt users to route date-based content to appropriate days and views
4. Provide intelligent notification reminders for time-based entries (95%+ delivery reliability)
5. Eliminate manual navigation to future dates to add content (90%+ reduction in navigation time)
6. Enable one-tap routing of content to any date across selected views
7. Provide intelligent content propagation: write once, appear automatically in all relevant views
8. Provide user control over where starred daily content appears in weekly and monthly views
9. Automatically flow content from monthly → weekly → daily and weekly → daily
10. Enable flexible text placement: users define text location independently from writing location
11. Support "write anywhere, appear anywhere" workflow with text box placement system
12. Eliminate manual copying, cutting, pasting between views and dates (80%+ reduction)
13. Enable seamless handwriting-to-typed-text replacement at any zoom level (95%+ accuracy)
14. Recognize multiple task completion methods (checkbox tap, cross-out, checkmark) naturally (95%+ recognition)
15. Provide intelligent task completion recognition and automatic prompts for rescheduling incomplete tasks
16. Deliver full zoom, pan, and spatial navigation capabilities with active writing at all zoom levels
17. Implement intelligent timezone handling that displays correct local time without disrupting calendar integrity

### 2.2 Success Metrics

**Date Intelligence Effectiveness:**
- Date recognition accuracy: 95%+ from handwriting/typed text
- 85%+ of date-based entries use automatic routing (vs. manual navigation)
- 90%+ reduction in time spent navigating to future dates to add content
- 80%+ of users use date-based routing within first week
- 75%+ user satisfaction with date recognition and routing
- Average 5-10 future-dated entries created per week via date routing

**Time Recognition & Reminder Effectiveness:**
- Time recognition accuracy: 95%+ from handwriting/typed text
- 80%+ of time-based entries receive reminder prompts
- 70%+ of users set at least one reminder when prompted
- 95%+ notification delivery reliability (on-device testing)
- 85%+ user satisfaction with reminder system
- 60%+ of users use multiple reminder times for important events
- Zero missed notifications due to app errors

**Content Propagation Effectiveness:**
- 80%+ reduction in manual copying/pasting between views
- 75%+ of starred content successfully appears in designated weekly/monthly locations
- 90%+ of monthly entries correctly appear in weekly/daily views
- 90%+ of weekly entries correctly appear in daily view
- 85%+ user satisfaction with automatic content flow
- Average user stars 3-5 daily items per day
- 70%+ users actively use cross-view content propagation weekly

**Text Placement Feature:**
- 70%+ users try text box placement feature within first week
- 50%+ users regularly use text box placement for at least some entries
- 85%+ user satisfaction with text box placement flexibility

**Smart Typist Satisfaction:**
- 85%+ users prefer typed replacement over keeping handwriting
- 95%+ handwriting recognition accuracy at all zoom levels

**Task Completion Methods:**
- 95%+ recognition accuracy for all completion methods
- 80%+ users use at least 2 different completion methods

**Performance:**
- Less than 50ms stylus input latency at all zoom levels
- Less than 2s from handwriting completion to typed replacement
- Less than 1s date recognition and prompt display
- Less than 1s time recognition and prompt display
- Less than 1s content routing to target date/view
- Less than 500ms reminder scheduling
- 60fps smooth zooming and panning (120fps on ProMotion displays)

**User Engagement & Retention:**
- 5+ sessions per week per active user
- 78%+ 30-day retention rate
- NPS score of 72+

---

## 3. User Stories & Use Cases

### 3.1 Primary User Stories

**As a user, I want to:**

**Date & Time Intelligence:**
1. Write "March 20, 2pm - Team meeting" anywhere and have the app recognize the date and time, then prompt me where to route it
2. Choose with one tap to have the entry appear on March 20 in daily, weekly, monthly, or all views
3. Be prompted to set a reminder for the 2pm meeting with smart suggestions (15 min before, 1 hour before, etc.)
4. Write future-dated tasks in today's view and have them automatically route to the correct future dates
5. Write a "brain dump" list with multiple dates/times and have each entry route to its respective date with reminders
6. Never have to manually navigate to a future date just to add one entry
7. Write dates in various formats (3/20, Mar 20, March 20th, tomorrow, next Friday) and have them all recognized correctly
8. Write times in various formats (2pm, 14:00, afternoon) and have them all recognized correctly
9. Receive reliable notifications at the time I specified, even if the app is closed
10. Snooze reminders if I need a few more minutes
11. Have reminders automatically dismissed when I complete the associated task
12. Edit reminder times if my plans change without manually canceling and recreating

**Content Propagation:**
13. Star a daily task and have it automatically appear in my weekly view where I choose, without rewriting or copying
14. Star a daily task and have it automatically appear in my monthly view in a location I specify
15. Write a goal in my monthly view and have it automatically appear in all weekly views for that month
16. Write a goal in my monthly view and have it automatically appear in the relevant daily views
17. Write a priority in my weekly view and have it automatically appear in all 7 daily views for that week
18. Never have to manually copy, cut, or paste content between monthly, weekly, and daily views or dates
19. Choose exactly where in my weekly and monthly views starred daily content should appear

**Text Box Placement:**
20. Place a text box where I want my typed text to appear, then write anywhere on the canvas
21. Have a dedicated "scratch area" at the bottom of my page where I can write messily without cluttering my organized page
22. Write handwriting in one location and have it automatically appear as typed text in a different location I chose
23. Create multiple text boxes on a page for different sections (header, tasks, notes, journal)
24. Write anywhere on the screen and have the text flow into the active text box

**Task Completion & Management:**
25. Cross out completed tasks with my stylus (like on paper) and have the app recognize them as complete
26. Draw a checkmark (✓) next to or over a task to mark it complete
27. Tap checkboxes to mark tasks complete (traditional digital method)
28. Use whichever completion method feels right in the moment
29. Be prompted at the end of my day (or first thing in the morning) to reschedule tasks I didn't finish
30. Choose which day to move incomplete tasks to, so I can plan realistically

**Canvas & Navigation:**
31. Zoom in with two fingers to write small, detailed notes and have them convert to typed text perfectly
32. Zoom out with two fingers to see my entire week or month at a glance for planning
33. Pan around the canvas with two fingers while zoomed in to navigate to different sections
34. Write at any zoom level (50% to 400%) and have handwriting recognition, date recognition, and time recognition work perfectly
35. Choose whether I navigate to the next day by swiping up/down (vertical) or left/right (horizontal)

**Timezone & Travel:**
36. See the current date and time in my local timezone without having my entire calendar shift or entries change dates when I travel
37. Schedule meetings that automatically display in the correct local time wherever I am, while the actual appointment time remains locked to the original timezone
38. Have reminders fire at the correct time in my current timezone when traveling

### 3.2 Enhanced Use Cases

#### Use Case 1: Write with Date & Time → Route → Set Reminder

**Scenario:** User needs to schedule a doctor appointment
```
User opens daily view (today: March 10)
User writes in scratch area: "March 20, 2pm - Doctor appointment"
Handwriting converts to typed text: "March 20, 2pm - Doctor appointment"
System detects: Date (March 20) + Time (2pm)
Smart routing & reminder prompt appears with options
User selects: "1 hour before" + "Also remind 1 day before"
User taps "Route & Set Reminder"
Entry routes to March 20 daily + weekly views
Two reminders scheduled:
  - March 19, 2pm (1 day before)
  - March 20, 1pm (1 hour before)
Confirmation: "✓ Routed to March 20 & 2 reminders set"
```

**Result:** Write once with date and time, route and set multiple reminders with a few taps, receive reliable notifications, zero manual work.

#### Use Case 2: Brain Dump with Multiple Dates & Times → Batch Route & Remind

**Scenario:** User has scattered tasks to capture with various dates and times
```
User writes rapid brain dump:
- March 15, 9am - Budget review meeting
- March 18, 2pm - Client presentation
- March 22 - Team retrospective (no time)
- April 5, 10am - Q2 planning session
- March 30, 5pm - Submit expense report

System recognizes 5 different dates, 4 with times
Batch routing & reminder prompt appears
User selects: "Yes, use smart defaults"
All 5 entries route to respective dates (daily + weekly)
4 reminders automatically scheduled with smart defaults
Confirmation: "✓ 5 entries routed, 4 reminders set"
```

**Result:** Capture everything quickly, system organizes by date and sets intelligent reminders automatically.

---

## 4. Functional Requirements

### 4.1 Intelligent Date Recognition System

**FR-1.1: Date Pattern Detection**

**Supported Date Formats:**

*Absolute Dates:*
- Numeric: `3/20`, `03/20`, `3/20/2025`, `03/20/2025`, `20/3`, `20/03`, `2025-03-20`
- Text: `March 20`, `Mar 20`, `March 20th`, `20 March`, `March 20, 2025`
- Short: `3/20`, `03-20`, `3.20`

*Relative Dates:*
- Named: `today`, `tomorrow`, `yesterday`, `next Monday`, `this Friday`, `last Wednesday`
- Expressions: `in 3 days`, `in 2 weeks`, `in 1 month`, `next week`, `next month`
- Period: `end of week`, `end of month`, `start of month`, `Q2 start`

*Date Ranges:*
- `March 20-25`, `3/20-3/25`, `March 20 through March 25`, `week of March 20`, `March`

**FR-1.2: Date Recognition Engine**

**Recognition Pipeline:**
1. Text analysis after handwriting conversion
2. Pattern matching using regex and NLP
3. Date parsing into date objects
4. Ambiguity resolution (5/6 = May 6 or June 5?)
5. Context analysis (surrounding text for clues)
6. Confidence scoring (0-100%)
7. Trigger routing prompt if confidence greater than 85%

**Performance:**
- Recognition latency: less than 500ms
- Accuracy: 95%+ for common formats, 90%+ for natural language
- On-device processing (no server-side analysis)

---

### 4.2 Intelligent Time Recognition & Reminder System

**FR-2.1: Time Pattern Detection**

**Supported Time Formats:**

*12-Hour Format:*
- `2pm`, `2:30pm`, `2:30 PM`, `2 o'clock`, `2p`

*24-Hour Format:*
- `14:00`, `14:30`, `1430`

*Contextual:*
- `morning`, `afternoon`, `evening`, `noon`, `midnight`

**FR-2.2: Time Recognition Engine**

**Recognition Pipeline:**
1. Text analysis for time patterns (parallel with date recognition)
2. Pattern matching using regex
3. Time parsing (hour, minute, AM/PM)
4. Ambiguity resolution (2 = 2am or 2pm based on context)
5. Confidence scoring
6. Trigger reminder prompt if time detected with date

**Performance:**
- Recognition latency: less than 500ms
- Accuracy: 95%+ for explicit times, 85%+ for contextual
- Confidence threshold: 85% to trigger prompt

**FR-2.3: Reminder Prompt System**

**Prompt Trigger Conditions:**
- Both date AND time detected in entry
- Entry type suitable for reminders (event, appointment, deadline)
- User hasn't disabled reminder prompts

**Integrated Routing & Reminder Prompt Interface:**

Shows event details, routing options (Daily/Weekly/Monthly views), and reminder settings with options for:
- 15 minutes before
- 30 minutes before
- 1 hour before
- 1 day before
- Custom time
- Multiple reminders option

**FR-2.4: Smart Reminder Timing Suggestions**

**Context-Aware Defaults:**

Entry Type Analysis:
- "meeting", "call" → 15 minutes before
- "appointment", "doctor", "dentist" → 1 hour before + 1 day before
- "deadline", "due", "submit" → 2 hours before + same day morning
- "event", "conference", "presentation" → 1 hour before + 1 day before
- "pick up", "drop off" → 30 minutes before

**FR-2.5: Notification Scheduling**

**Platform Implementation:**

iOS (UserNotifications):
- Use UNUserNotificationCenter for scheduling
- UNCalendarNotificationTrigger for time-based reminders
- Store notification identifiers for cancellation

Android (WorkManager):
- Use WorkManager for reliable background execution
- OneTimeWorkRequest with calculated delay
- Notification channels for categorization

**FR-2.6: Reminder Management**

**Permission Handling:**
- Request notification permissions on first use
- Gracefully handle denied permissions
- Provide settings deep link

**Features:**
- Edit reminders after creation
- View all upcoming reminders
- Snooze functionality (5/10/15/30 min, 1 hour options)
- Auto-dismiss on task completion
- Sync across devices

**FR-2.7: Reminder Settings**

Settings include:
- Enable/disable reminder prompts
- Default reminder timing for different entry types
- Multiple reminders per entry
- Notification sound and style
- Snooze defaults
- Sync preferences
- Quick presets (5 min, 15 min, 30 min, 1 hour, 2 hours, 1 day, 1 week, custom)

---

### 4.3 Cross-View Content Propagation System

**FR-3.1: Content Hierarchy and Flow Rules**

**Three-Level Hierarchy:**
1. Monthly Level (highest, broadest)
2. Weekly Level (middle, medium scope)
3. Daily Level (lowest, most detailed)

**Automatic Downward Flow:**
- Monthly → Weekly: Content in monthly view appears in all weekly views within that month
- Monthly → Daily: Content in monthly view appears in relevant daily views
- Weekly → Daily: Content in weekly view appears in all 7 daily views for that week

**Selective Upward Flow (Star-Based):**
- Daily → Weekly: Only starred daily content appears in weekly view
- Daily → Monthly: Only starred daily content appears in monthly view
- User controls where starred content appears via text box configuration

**Flow Principles:**
- Write once, visible everywhere relevant
- Context propagates down (big picture in lower views)
- Highlights propagate up (important details surface)
- Bidirectional sync (edit anywhere, changes everywhere)
- Real-time propagation (less than 1 second latency)

**FR-3.2: Starring System**

Every entry in daily/weekly views has star icon (☆/★). Users can:
- Tap to toggle between unstarred and starred
- Configure star destinations (weekly/monthly locations)
- Use quick star with default destinations
- Long-press for custom destination selection

**FR-3.3: Content Destination Configuration**

Users can configure text boxes to receive:
- Starred daily items from specific days
- Starred weekly items
- Content type filters (tasks, events, notes)
- Sort preferences (chronological, date added, etc.)

---

### 4.4 Text Box Placement System

**FR-4.1: Text Box Creation**

**Creation Methods:**
1. Tap and drag to define area
2. Quick tap for default-sized box
3. Template-based with pre-placed boxes

**Text Box Properties:**
- Position (x, y coordinates)
- Size (width × height, resizable)
- Active state indicator
- Font preset assignment (1, 2, or 3)
- Alignment (left, center, right, justify)
- Label (optional)
- Auto-expand toggle
- Border and background styling
- Padding

**FR-4.2: Text Box Activation**

One text box active at a time. Activation methods:
- Tap inside any text box
- Select from toolbar dropdown
- Auto-activation (if only one box on page)

**Visual Feedback:**
- Active box: Blue/green glowing border
- Inactive boxes: Subtle gray border or no border
- Toolbar indicator showing active box name

**FR-4.3: Writing Location Independence**

**Core Principle:** Text location ≠ Writing location

Users can:
- Activate text box at top of page
- Write in scratch area at bottom
- Handwriting converts to typed text
- Typed text appears in activated text box (not where written)

**Handwriting Input Locations:**
1. Scratch Area (30-50% of page bottom) - dedicated messy writing space
2. Anywhere on Canvas - margins, empty spaces, over content
3. Separate Writing Panel (Optional) - split-screen mode

**FR-4.4: Text Box Content Management**

**Text Flow:**
- Text flows into active box in chronological order
- Wraps automatically within box width
- Line spacing applied from preset
- Can reorder via drag-and-drop

**Text Box Capacity:**
- Auto-expansion (default): box grows vertically as needed
- Fixed size: scroll internally or reduce font to fit
- Manual resizing with drag handles

**FR-4.5: Scratch Area Management**

**Features:**
- Always visible (default) or show on demand
- Auto-clear after conversion (configurable delay)
- Manual clear button
- Selective clear with lasso tool
- Handwriting layer toggle (show/hide)

**FR-4.6: Text Box Styling**

Per-box customization:
- Font preset assignment
- Alignment
- Background and border
- Padding and margins
- Visual themes (minimal, classic, notebook, card, sticky note, custom)

**FR-4.7: Text Box Templates**

Built-in templates for daily pages:
1. Simple Day (one large text box)
2. Structured Day (header + tasks + schedule + notes)
3. Time-Blocked (hourly schedule + notes sidebar)
4. Cornell Notes (main + sidebar + summary)
5. Bullet Journal (header + tasks + tracker + journal)
6. Focus Mode (single priority box + scratch area)

Users can create and save custom templates.

---

### 4.5 Smart Typist System

**FR-5.1: Handwriting to Typed Text Conversion**

**Conversion Process:**
1. User writes with stylus anywhere on canvas
2. Handwriting appears as ink strokes (real-time, less than 50ms latency)
3. User completes word/pauses (500-1000ms)
4. Recognition engine processes strokes
5. Text recognized (within 2 seconds)
6. Handwriting strokes fade out
7. Typed text fades in at active text box location
8. Original handwriting stored as backup (hidden)

**Conversion Triggers:**
- Auto: After 1 second pause
- Auto: When stylus lifts and waits 500ms
- Auto: When user starts next line
- Manual: "Convert Now" button
- Batch: "Convert All" on entire page

**FR-5.2: Selective Handwriting Preservation**

**"Keep as Handwriting" Feature:**

Use cases for keeping handwriting:
- Signatures
- Diagrams and flowcharts
- Mathematical formulas
- Sketches and illustrations
- Personal notes
- Artistic elements

Methods:
- Pre-emptive: Mark before conversion
- Selective: Revert after conversion
- Shows lock icon indicator

**FR-5.3: Conversion Modes**

Three modes:
1. Auto-Convert (Default): All handwriting → typed text automatically
2. Manual Convert: Handwriting stays until user converts
3. Hybrid (Intelligent): AI detects content type and decides

**FR-5.4: Font Preset Application**

**Three Customizable Presets:**

Preset 1 (Default: "Headers"):
- Bold sans-serif, 18pt
- Dark blue color
- Use for section headers, titles

Preset 2 (Default: "Body"):
- Regular sans-serif, 14pt
- Black color
- Use for main text, notes

Preset 3 (Default: "Notes"):
- Light serif, 12pt
- Dark gray color
- Use for quick capture, annotations

Each preset configurable for:
- Font family, size, weight, style
- Text color
- Line height
- Letter spacing
- Default alignment

**FR-5.5: Original Handwriting Preservation**

All converted handwriting:
- Saved in background as vector data
- Linked to corresponding typed text
- Can view original via long-press
- Can revert to handwriting permanently
- Export options (typed only, handwriting only, both, hybrid)

**FR-5.6: Handwriting Recognition Accuracy**

Target accuracy:
- Clear handwriting: 98%+
- Average handwriting: 95%+
- Messy handwriting: 85%+
- Cursive: 90%+

Supported:
- Print, cursive, mixed styles
- Common abbreviations
- Special symbols (→, ✓, ★, etc.)
- Multiple languages (Phase 1: English)

**FR-5.7: Manual Correction**

Features:
- Inline editing with keyboard
- "This Should Be..." alternatives
- Undo conversion (within 10 seconds)
- Learning system from corrections

---

### 4.6 Task Completion Methods

**FR-6.1: Recognition of Multiple Completion Methods**

**Three Natural Completion Methods:**

1. **Checkbox Tap (Digital Native)**
   - Interactive checkbox
   - Tap to toggle complete/incomplete
   - Syncs across all views

2. **Cross-Out (Paper Planner Habit)**
   - Draw line through text with stylus
   - Cross-out gesture recognized (95%+ accuracy)
   - Task updates to strikethrough
   - Checkbox auto-checks

3. **Checkmark Drawing (Quick Mark)**
   - Draw ✓ next to or over task
   - Checkmark gesture recognized
   - Checkbox fills, task marked complete

**FR-6.2: Cross-Out Gesture Recognition**

**Supported Stroke Patterns:**
- Horizontal line (95%+ recognition)
- Diagonal line (90%+ recognition)
- Z-pattern (85%+ recognition)

**Recognition Criteria:**
- Stroke crosses greater than 60% of task text width
- Stroke vertical displacement less than 30% of text height
- Stroke drawn over or near task text area
- Confidence score greater than 85%

**FR-6.3: Checkmark Gesture Recognition**

**Supported Patterns:**
- Standard ✓ (95%+ recognition)
- Check box fill (90%+ recognition)
- Informal checks (85%+ recognition)

**Recognition Criteria:**
- Drawn near task text or over checkbox area
- Pattern resembles checkmark shape
- Size: 0.5-3cm typical
- Confidence greater than 85%

**FR-6.4: Task Creation from Handwriting**

**Automatic Checkbox Detection:**
- User writes starting with ☐, [ ], or bullet in task context
- Converts to interactive checkbox + text
- Manual task creation available

**FR-6.5: Completion State Synchronization**

**Cross-View Sync:**
- Task completed in one view updates all views within 1 second
- All associated reminders auto-cancel
- Offline completion syncs when connection restored
- Can uncomplete and restore reminders

**FR-6.6: Task Visual States**

States:
1. Active (Not Started): ☐ Task description
2. In Progress (Optional): ◐ Task description
3. Completed: ☑ ~~Task description~~
4. Deferred/Cancelled: ☒ Task description

**FR-6.7: Completion Filters and Views**

Filters:
- All Tasks
- Active Tasks (incomplete only)
- Completed Tasks
- Completed Today
- Completed This Week
- Overdue

**FR-6.8: Proactive Task Reschedule Prompts**

**End of Day Scan:**
- Daily at user-configured time (e.g., 8 PM)
- Scans for incomplete tasks
- Notification if incomplete tasks exist
- Reschedule interface with options:
  - Tomorrow
  - This Week (pick day)
  - Next Week
  - Specific Date
  - Remove (not doing it)

**Bulk Rescheduling:**
- Select destination for all tasks at once
- Option to update reminder times
- Track rescheduled count for analytics

**Smart Suggestions:**
- AI analyzes patterns
- Identifies frequently rescheduled tasks
- Suggests making tasks recurring
- Learns when user doesn't want prompts

---

### 4.7 Zoom, Pan & Spatial Navigation

**FR-7.1: Pinch-to-Zoom**

**Zoom Range:**
- Minimum: 50% (overview)
- Maximum: 400% (detail)
- Default: 100%

**Zoom Gesture:**
- Two-finger pinch in/out
- Smooth, continuous scaling
- 60fps minimum (120fps on ProMotion)
- Focal point: center between fingers

**Zoom Persistence:**
- Zoom level saved per page
- Or reset on page change (setting)

**FR-7.2: Two-Finger Pan**

- Drag in any direction
- 60fps smooth panning
- Works at all zoom levels
- Rubber-banding at boundaries

**FR-7.3: Writing at All Zoom Levels**

- Write at any zoom (50%-400%)
- Recognition accuracy consistent across zoom levels
- Typed text appears at actual size in text box
- Target: 95%+ accuracy at all zoom levels

**FR-7.4: Spatial Navigation (Page Transitions)**

**Vertical Navigation (Default):**
- Swipe up → next day
- Swipe down → previous day
- Continuous scrolling

**Horizontal Navigation (Alternative):**
- Swipe left → next day
- Swipe right → previous day
- Page-flipping style

**User Choice:**
- Settings to select preferred direction
- Jump navigation with date picker

**FR-7.5: Minimap (Optional)**

- Small overview in corner
- Shows entire page
- Highlight box for current viewport
- Tap to jump to area

**FR-7.6: Portrait vs. Landscape**

**Portrait Mode:**
- Full width, scroll vertically
- Good for daily pages

**Landscape Mode:**
- More horizontal space
- Weekly view: 7 days side-by-side
- Scratch panel on side

---

### 4.8 Timezone & Calendar Intelligence

**FR-8.1: Timezone Display**

**Current Behavior:**
- Display all dates/times in user's current timezone
- When traveling, show local time equivalents
- Calendar dates remain stable (no date shifting)

**Example:**
```
User in NYC schedules: "March 20, 2pm EST - Board meeting"
User travels to Tokyo (JST, +13 hours ahead)
Entry displays: "Board meeting - 2pm EST (4am JST, March 21)"
Calendar still shows March 20 (date stable)
```

**FR-8.2: Reminder Timezone Handling**

**Options:**
1. Fire in event's original timezone
2. Fire in user's current timezone

User configurable in settings per reminder or globally.

**Example:**
```
Reminder set for March 20, 1pm EST
User in Tokyo: Fires at March 21, 3am JST (= March 20, 1pm EST)
Or if "current timezone" enabled: Fires at 1pm JST
```

**FR-8.3: Timezone-Aware Entry Creation**

When user writes time-based entry:
- Detect if timezone specified (EST, PST, JST, etc.)
- Store event with original timezone
- Display conversions to user's current timezone
- Calendar placement based on event date, not local date

---

## 5. Non-Functional Requirements

### 5.1 Performance

**Date & Time Recognition:**
- Recognition latency: less than 500ms
- Prompt display: less than 100ms
- Routing execution: less than 1 second
- Reminder scheduling: less than 500ms

**Content Propagation:**
- Cross-view sync: less than 1 second
- Starred content update: less than 500ms
- Edit sync: less than 1 second

**Text Box & Conversion:**
- Text box creation: less than 200ms
- Handwriting to typed text: less than 2 seconds
- Text flow to text box: less than 500ms

**Overall System:**
- App launch: less than 2 seconds
- View switching: less than 500ms
- Zoom operations: 60fps (120fps on ProMotion)
- Stylus latency: less than 50ms at all zoom levels
- Handwriting recognition: 95%+ accuracy at any zoom

### 5.2 Reliability

**Data Integrity:**
- Zero data loss for routed entries and reminders
- Automatic saving every 15 seconds
- All routing operations atomic
- Routed entry links maintained

**Notification Reliability:**
- 95%+ delivery success (within OS limitations)
- Failed notifications queued for retry
- Reminder sync across devices
- Notification limits handled gracefully

**Sync Reliability:**
- Cross-view sync success: 99.5%+
- Conflict resolution for simultaneous edits
- Offline queue with automatic retry
- Cloud sync with local fallback

### 5.3 Usability

**Learnability:**
- First successful date routing: within 2 minutes
- First reminder setup: within 3 minutes
- Onboarding completion: less than 5 minutes
- 80%+ users discover features naturally

**Efficiency:**
- Date routing workflow: 3 taps average
- Reminder setup: 2-4 taps average
- Time saved vs. manual: 80%+ reduction

**Error Prevention:**
- Date ambiguity prompts
- Invalid date warnings
- Duplicate entry detection
- Undo always available

### 5.4 Scalability

- Support 10,000+ entries per user
- Support 100+ routed entries per day
- Support 1,000+ scheduled reminders
- No performance degradation with volume

### 5.5 Compatibility

**Platform Support:**
- iOS/iPadOS 16.0+
- Android 12.0+
- Web version (future)
- macOS (Catalyst version)

**Date/Time Format Compatibility:**
- US formats (MM/DD)
- International formats (DD/MM)
- ISO formats (YYYY-MM-DD)
- 12-hour and 24-hour time

### 5.6 Security and Privacy

**Data Protection:**
- All entries encrypted at rest
- Routing and reminder metadata encrypted
- End-to-end encryption for cloud sync
- No server-side content analysis

**Privacy:**
- Date/time recognition on-device
- No handwriting data sent to servers
- User owns all data
- GDPR/CCPA compliant

---

## 6. Technical Architecture

### 6.1 Technology Stack

**iOS:**
- Language: Swift 5.9+
- UI: SwiftUI
- Handwriting: PencilKit + Vision Framework
- Database: Core Data or Realm
- Notifications: UserNotifications framework
- ML: Core ML for date/time recognition
- Sync: CloudKit or custom backend

**Android:**
- Language: Kotlin
- UI: Jetpack Compose
- Handwriting: Google ML Kit
- Database: Room
- Notifications: NotificationManager + WorkManager
- ML: TensorFlow Lite
- Sync: Firebase or custom backend

### 6.2 Database Schema

**Entries Table:**
- id (UUID, Primary Key)
- content (Text)
- entry_type (String: task/event/note)
- created_date (Date)
- target_date (Date)
- target_time (Time)
- has_checkbox (Boolean)
- is_completed (Boolean)
- is_starred (Boolean)
- has_reminder (Boolean)

**RoutingRecords Table:**
- id (UUID, Primary Key)
- entry_id (UUID, Foreign Key)
- target_date (Date)
- view_type (String: daily/weekly/monthly)
- routed_at (Timestamp)

**Reminders Table:**
- id (UUID, Primary Key)
- entry_id (UUID, Foreign Key)
- reminder_time (DateTime)
- offset_minutes (Integer)
- offset_type (String)
- notification_title (String)
- notification_body (String)
- is_fired (Boolean)
- is_dismissed (Boolean)
- is_snoozed (Boolean)
- snooze_until (DateTime)
- platform_notification_id (String)
- created_at (Timestamp)

**TextBoxes Table:**
- id (UUID, Primary Key)
- page_id (UUID)
- position_x (Float)
- position_y (Float)
- width (Float)
- height (Float)
- font_preset (Integer: 1/2/3)
- label (String)

### 6.3 System Architecture

**Components:**
1. Date/Time Recognition Engine
2. Routing System
3. Reminder/Notification System
4. Content Propagation Engine
5. Text Box Management System
6. Handwriting Recognition System
7. Sync Engine
8. UI Layer

**Data Flow:**
```
User Input (Handwriting)
  ↓
Recognition Engine (Date/Time/Text)
  ↓
Routing Prompt + Reminder Prompt
  ↓
User Confirmation
  ↓
Database Updates + Notification Scheduling
  ↓
Content Propagation
  ↓
Sync to Cloud
  ↓
Push to Other Devices
```

---

## 7. UI Layout Specifications

### 7.1 Daily View

The daily view is the primary workspace. It uses a three-column layout on a warm cream canvas with the following sections:

**Layout Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│  MONDAY 01/01                              NOTES            │
│                                            ┌──────────────┐ │
│  FOCUS POINTS  Most important tasks.       │  Grid Paper   │ │
│  ┌──┬──────────────┐  ACTION LIST ☺        │  Area         │ │
│  │☐ │ Task line     │  ┌──┬────────────┐   │              │ │
│  │☐ │ Task line     │  │☐ │ Task line   │   │              │ │
│  │☐ │ Task line     │  │☐ │ Task line   │   │              │ │
│  │☐ │ Task line     │  │☐ │ Task line   │   │              │ │
│  │☐ │ Task line     │  │☐ │ Task line   │   │              │ │
│  │☐ │ Task line     │  │☐ │ Task line   │   │              │ │
│  │☐ │ Task line     │  │☐ │ Task line   │   └──────────────┘ │
│  └──┴──────────────┘  │☐ │ Task line   │                    │
│                        │☐ │ Task line   │   TODAY'S WIN      │
│  TIME BLOCK            │☐ │ Task line   │   ─────────────    │
│  ┌──────┬──────────┐  │☐ │ Task line   │   ─────────────    │
│  │ Time │ Activity │  │☐ │ Task line   │   ─────────────    │
│  │      │          │  │☐ │ Task line   │                    │
│  │      │          │  │☐ │ Task line   │                    │
│  │      │          │  └──┴────────────┘                    │
│  └──────┴──────────┘                                        │
└─────────────────────────────────────────────────────────────┘
```

**Section Details:**

| Section | Rows | Features |
|---------|------|----------|
| Focus Points | 7 | Square checkboxes, subtitle "Most important tasks." |
| Action List | 14+ | Square checkboxes, smiley icon (☺) in header |
| Notes | N/A | Graph-paper grid, bordered rectangle |
| Time Block | 7 | Two-column (time / activity) |
| Today's Win | 3 | Simple ruled lines, no checkboxes |

**Design Notes:**
- Focus Points is intentionally limited to 7 items to encourage prioritization
- Action List extends the full vertical height of the center column
- Notes uses a grid pattern (not ruled lines) to support sketches and diagrams
- Today's Win is positioned at the bottom-right as a daily reflection prompt

### 7.2 Weekly View (Focus Week)

**Layout Structure:**
```
┌──────────────────────────────────────────────────────────────┐
│  FOCUS WEEK 01                                               │
│                                                              │
│  30 MONDAY | 01 TUESDAY | 02 WEDNESDAY | 03 THURSDAY | ...  │
│  ┌─────────┬──────────┬────────────┬────────────┬─────────┐ │
│  │ Task    │ Task     │ Task       │ Task       │ Task    │ │
│  │ area    │ area     │ area       │ area       │ area    │ │
│  │ (5 rows)│ (5 rows) │ (5 rows)   │ (5 rows)   │(5 rows) │ │
│  ├─────────┼──────────┼────────────┼────────────┼─────────┤ │
│  │01       │          │            │            │         │ │
│  │03       │          │            │            │         │ │
│  │05  Time │          │            │            │         │ │
│  │07  Block│          │            │            │         │ │
│  │09  Grid │          │            │            │         │ │
│  │11       │          │            │            │         │ │
│  │01       │          │            │            │         │ │
│  └─────────┴──────────┴────────────┴────────────┴─────────┘ │
└──────────────────────────────────────────────────────────────┘
```

**Section Details:**

- **Header:** "FOCUS WEEK" (bold) + week number (regular weight)
- **Day columns:** 7 equal columns, Monday–Sunday
- **Day headers:** Date number + day name (e.g., "30 MONDAY")
- **Upper section:** Open task/notes area per day (~5 ruled rows)
- **Lower section:** Time-blocked schedule using 2-hour increments (01, 03, 05, 07, 09, 11, 01)
- **Week selector:** W01–W04 pills appear as dropdown from sidebar month item

**Week Selector Behavior:**
- Tapping a month (e.g., JAN) in the sidebar expands to show W01–W04 pills
- Pills are rounded rectangles with warm gray fill
- Active week pill has darker fill
- Tapping a week navigates to that week's Focus Week view

### 7.3 Monthly View

**Layout Structure:**
- Standard calendar grid: 7 columns × 5 rows
- Column headers: MONDAY through SUNDAY (uppercase, centered)
- Each cell provides generous space for handwritten entries
- Grid borders in warm tan (`#E8E2D6`)
- No time-blocking — monthly view is for at-a-glance overview

**Content per Cell:**
- Date number (top-left of cell)
- Handwritten events/appointments visible within cell
- Starred daily items propagated to appropriate cells
- Tapping a cell navigates to that day's daily view

### 7.4 Yearly View

**Layout Structure:**
- 12 mini calendar grids arranged in a 4×3 layout
- Rows: JAN–APR, MAY–AUG, SEP–DEC
- Each mini calendar: Sun–Sat columns with standard week rows
- Month name in uppercase above each grid
- Current month dates in dark text (`#1A1A1A`)
- Overflow dates (previous/next month) in lighter gray or muted red

**Interaction:**
- Tapping a month navigates to that month's monthly view
- Tapping a specific date navigates to that day's daily view
- Year displayed in header area

### 7.5 Alternative Daily View (Full Focus Planner-Inspired)

Based on competitive analysis, an alternative daily layout template is available:

**Layout Structure (Book-Spread, 2 Days per Spread):**
```
┌──────────────────────────┐  ┌──────────────────────────┐
│  TUESDAY    8/15         │  │  WEDNESDAY   8/16        │
│                          │  │                          │
│  ○ Morning Ritual        │  │  ○ Morning Ritual        │
│  ○ Evening Ritual        │  │  ○ Evening Ritual        │
│  ○ Workday Startup       │  │  ○ Workday Startup       │
│  ○ Workday Shutdown      │  │  ○ Workday Shutdown      │
│                          │  │                          │
│  DAILY BIG 3             │  │  DAILY BIG 3             │
│  ◯ ──────────            │  │  ◯ ──────────            │
│  ◯ ──────────  APPTS     │  │  ◯ ──────────  APPTS     │
│  ◯ ──────────  ────      │  │  ◯ ──────────  ────      │
│                ────      │  │                ────      │
│  OTHER TASKS   ────      │  │  OTHER TASKS   ────      │
│  │ ──────────            │  │  │ ──────────            │
│  │ ──────────  SCHEDULE  │  │  │ ──────────  SCHEDULE  │
│  │ ──────────  5 ──      │  │  │ ──────────  5 ──      │
│  │ ──────────  6 ──      │  │  │ ──────────  6 ──      │
│  │ ──────────  7 ──      │  │  │ ──────────  7 ──      │
│  │ ──────────  ...       │  │  │ ──────────  ...       │
│  │ ──────────  9 ──      │  │  │ ──────────  9 ──      │
│                          │  │                          │
│  DAILY WIN     Legend    │  │  DAILY WIN     Legend    │
│  ──────────    ✓ Done    │  │  ──────────    ✓ Done    │
│                □ To Do   │  │                □ To Do   │
│  pg 34         etc.      │  │  pg 35         etc.      │
└──────────────────────────┘  └──────────────────────────┘
```

**Sections:**
- **Ritual Checkboxes** (top-right): Morning, Evening, Workday Startup, Workday Shutdown
- **Daily Big 3:** 3 circle checkboxes for most important tasks
- **Appointments:** Small sidebar section for time-specific events
- **Other Tasks & Notes:** Extended ruled area with vertical checkbox column
- **Schedule:** Hourly timeline (5am–9pm) in a side column
- **Daily Win:** 2 ruled lines for reflection
- **Status Legend (footer):** ✓ Done, □ To Do, ↘ Delegate, → Defer, ✕ Delete, / Waiting, ★ Important, ? Question

---

## 8. Navigation & Information Architecture

### 8.1 Sidebar Navigation Structure

The left sidebar provides the primary navigation hierarchy:

```
┌──────┐
│  12  │  ← Yearly overview (tap → yearly view)
├──────┤
│ JAN  │  ← Month (tap → monthly view, expand → week pills)
│ FEB  │     ┌─────┐
│ MAR  │     │ W01 │  ← Week pills (visible when month expanded)
│ APR  │     │ W02 │
│ MAY  │     │ W03 │
│ JUN  │     │ W04 │
│ JUL  │     └─────┘
│ AUG  │
│ SEP  │
│ OCT  │
│ NOV  │
│ DEC  │
├──────┤
│ NOTE │  ← Notes section
└──────┘
```

**Navigation Behavior:**

| Action | Result |
|--------|--------|
| Tap "12" | Navigate to yearly overview |
| Tap month (e.g., JAN) | Navigate to monthly calendar for January |
| Expand month | Show W01–W04 week pills |
| Tap week pill (e.g., W01) | Navigate to Focus Week view for that week |
| Within weekly/daily view | Swipe left/right to navigate days |
| Tap date in monthly/yearly | Jump to that day's daily view |
| Tap "NOTE" | Navigate to notes section |

### 8.2 Toolbar

**Standard Toolbar (6 Icons):**

| Position | Icon | Function |
|----------|------|----------|
| 1 | Image (landscape) | Insert image / sticker |
| 2 | Pen (angled) | Handwriting / stylus mode |
| 3 | T (in box) | Text mode / text box creation |
| 4 | Grid squares | Layout / template selector |
| 5 | Corner brackets | Crop / frame / selection tool |
| 6 | Box + arrow (optional) | Export / share |

**Toolbar Position:** Top center, horizontally centered  
**Contextual Items:**
- Home (house icon): Top-left corner
- Undo / Redo: Below home icon (left side)
- Search (magnifying glass): Top-right corner

### 8.3 Navigation Flow Diagram

```
Yearly (12)
  └── Monthly (JAN–DEC)
        ├── Weekly (W01–W04) → Focus Week View
        │     └── Daily (Mon–Sun) → Daily View
        └── Daily (tap date) → Daily View

Notes (NOTE)
  └── Freeform notebook pages
```

### 8.4 Cross-View Navigation Shortcuts

| From | To | Gesture / Action |
|------|-----|-----------------|
| Daily → Next Day | Swipe left or down (configurable) |
| Daily → Previous Day | Swipe right or up (configurable) |
| Daily → Weekly | Tap current week pill in sidebar |
| Daily → Monthly | Tap current month in sidebar |
| Monthly → Daily | Tap any date cell |
| Weekly → Daily | Tap any day column header |
| Any → Yearly | Tap "12" in sidebar |
| Any → Specific Date | Search or date picker |

---

## 9. Goal Setting & Review System

### 9.1 Goal Detail Page

Based on competitive analysis (Full Focus Planner methodology), the planner includes a structured goal-setting framework:

**Goal Detail Layout:**
```
┌──────────────────────────────────────────────────────┐
│  GOAL DETAIL                                         │
│                                                      │
│  ○ BODY    ○ LOVE       ○ MONEY                     │
│  ○ MIND    ○ FAMILY     ○ WORK                      │
│  ○ SPIRIT  ○ COMMUNITY  ○ HOBBIES                   │
│                                                      │
│  GOAL STATEMENT  Write your SMARTER Goal.            │
│  ──────────────────────────────────────              │
│  ──────────────────────────────────────              │
│  ──────────────────────────────────────              │
│                                                      │
│           ○ ACHIEVEMENT GOAL    ○ HABIT GOAL         │
│                                                      │
│  KEY MOTIVATIONS  Write, then rank, your key         │
│  motivations.                                        │
│  ──────────────────────────────────────              │
│  ──────────────────────────────────────              │
│  ──────────────────────────────────────              │
│  ──────────────────────────────────────              │
│                                                      │
│  NEXT STEPS  List the first few projects or tasks    │
│  that make up your goal.                             │
│  │ ──────────────────────────────────                │
│  │ ──────────────────────────────────                │
│  │ ──────────────────────────────────                │
│  │ ──────────────────────────────────                │
│  │ ──────────────────────────────────                │
│                                                      │
│  CELEBRATION  Decide how you'll celebrate your       │
│  success.                                            │
│  ──────────────────────────────────────              │
│  ──────────────────────────────────────              │
│                                                      │
│  GOAL PROGRESS  Track your achievement-goal progress.│
│  ├──────────────────────────────────────┤            │
│  0%                                 100%             │
│                                                      │
│  STREAKTRACKER™  Track your habit-goal progress.     │
│  M1 │1│2│3│4│5│...│29│30│31│                        │
│  M2 │1│2│3│4│5│...│29│30│31│                        │
│  M3 │1│2│3│4│5│...│29│30│31│                        │
└──────────────────────────────────────────────────────┘
```

**Components:**

| Component | Type | Details |
|-----------|------|---------|
| Life Categories | Radio buttons (9) | Body, Mind, Spirit, Love, Family, Community, Money, Work, Hobbies |
| Goal Statement | Text area (3 lines) | SMARTER framework prompt |
| Goal Type | Radio buttons (2) | Achievement Goal / Habit Goal |
| Key Motivations | Text area (4 lines) | Write and rank motivations |
| Next Steps | Checklist (5 lines) | Vertical checkbox column + text |
| Celebration | Text area (2 lines) | Reward planning |
| Goal Progress | Progress bar | 0%–100% horizontal bar (for achievement goals) |
| StreakTracker | Grid (3×31) | Month rows × day columns (for habit goals) |

### 9.2 Weekly Preview / Review Page

A structured weekly planning and reflection spread:

**Left Page — Review:**

| Section | Description |
|---------|-------------|
| Weeks in Quarter | Countdown indicator (13, 12, 11... 0) |
| After-Action Review | 3 lines: "List your 3 biggest wins from the week" |
| Weekly Big 3 Progress | 3 numbered items with percentage completion |
| Habit Performance | Grid tracker (habits × 7 days) |
| What Worked / What Didn't / What to Change | 6+ ruled lines for reflection |

**Right Page — Preview:**

| Section | Description |
|---------|-------------|
| Review & Overview | Checkboxes: Mission & Values, Projects, Goals, Calendar, Open Tasks, Daily Notes |
| Professional / Personal | Two-column upcoming commitments |
| Rejuvenation | "Choose 3 ways to better sleep, eat, move, connect, or relax this coming week" — 3 boxes |
| Weekly Big 3 | 3 circle checkboxes: "Your 3 most important priorities for the coming week" |

### 9.3 Content Propagation: Goals → Weekly → Daily

Goals flow down through the planning hierarchy:

```
Goal Detail (quarterly/annual)
  └── Key Motivations → visible in Weekly Preview
  └── Next Steps → flow to Weekly Big 3
        └── Weekly Big 3 → flow to Daily Big 3
              └── Daily Big 3 tasks → visible in Focus Points
```

**Automatic Propagation Rules:**
- Weekly Big 3 items appear at the top of each day's Focus Points
- Goal Next Steps can be assigned to specific weeks
- StreakTracker updates automatically when daily habits are marked complete
- Goal Progress bar updates based on Next Steps completion percentage

---

## 10. Development Phases & Timeline

### Phase 1 (Weeks 1-8): Core Date Routing + Reminders MVP

**Priority: CRITICAL**

Tasks:
1. Basic handwriting recognition (platform APIs)
2. Date pattern detection (regex-based)
3. Time pattern detection (regex-based)
4. Simple routing prompt UI
5. Integrated reminder prompt UI
6. Route entry to target date (daily view)
7. Schedule platform notifications
8. Display routed entries
9. Basic cross-view sync

**Deliverable:** User can write "March 20, 2pm - Meeting", route it, and set 15-minute reminder with one tap.

### Phase 2 (Weeks 9-16): Advanced Features

**Priority: HIGH**

Tasks:
1. Natural language date parsing
2. Natural language time parsing
3. Batch routing for multiple entries
4. Batch reminder setup
5. Text box system (create, position, style)
6. Smart typist (handwriting to text in boxes)
7. Task completion recognition
8. Auto-dismiss reminders on completion
9. Weekly/monthly view routing
10. Reminder management UI

**Deliverable:** Full date/time routing across all views with comprehensive reminder system.

### Phase 3 (Weeks 17-24): Polish & Integration

**Priority: MEDIUM**

Tasks:
1. Multi-view content propagation (starring)
2. Task reschedule prompts
3. Reminder rescheduling
4. Zoom and pan functionality
5. Edit routing after creation
6. Edit reminders after creation
7. Timezone intelligence
8. Timezone-aware reminders
9. Settings and customization
10. Reminder notification settings

**Deliverable:** Feature-complete app ready for beta testing.

### Phase 4 (Weeks 25-28): Testing & Launch

**Priority: HIGH**

Tasks:
1. Performance optimization
2. Bug fixes and edge cases
3. Notification reliability testing
4. Accessibility compliance
5. Beta testing program
6. App Store optimization

**Deliverable:** Production-ready app for public launch.

**Total Timeline: ~28 weeks (7 months)**

---

## 11. Success Criteria & Launch Readiness

### Must-Have for Launch

**Core Functionality:**
- Date recognition: 95%+ accuracy
- Time recognition: 95%+ accuracy
- Reminder delivery: 95%+ reliability
- Routing execution: less than 1 second
- All three views support routing
- Edit routing/reminders functionality
- Undo within 10 seconds
- Cross-view sync: less than 1 second

**User Experience:**
- Routing prompt intuitive (85%+ success in testing)
- Reminder setup intuitive (80%+ success)
- Date/time formats work internationally
- Onboarding tutorial included
- Visual indicators for routed entries and reminders
- Confirmation notifications

**Quality:**
- Zero critical bugs
- Crash rate: less than 0.1%
- No data loss
- Offline functionality works
- Accessibility compliance

**Integration:**
- Works with text box system
- Works with starring system
- Works with task management
- Works with cross-view propagation

### Nice-to-Have for Launch

- Recurring date patterns
- Multiple dates splitting
- Smart routing suggestions with ML
- Routing analytics dashboard
- Export routing/reminder data

### Launch Blockers

**Critical Issues:**
- Data loss during routing/reminder scheduling
- Routing failures: greater than 1%
- Notification delivery: less than 90%
- Recognition accuracy: less than 85%
- Crashes during operations
- Cross-device sync breaking
- Accessibility failures

---

## 12. Risks & Mitigations

### Technical Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Date/time recognition insufficient | High | Medium | Extensive testing, fallback to manual entry |
| NLP model too large for on-device | High | Medium | Model optimization, cloud fallback |
| Notification reliability issues | High | Medium | Thorough platform testing, fallback mechanisms |
| Routing conflicts | High | Low | Transaction-based routing, automatic rollback |
| Cross-view sync performance | High | Medium | Optimize algorithm, debouncing, caching |
| Notification limits (iOS 64) | Medium | Medium | Smart cleanup, warning system |

### User Experience Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Prompt interrupts writing flow | High | High | Settings for auto-route, smart defaults, keyboard shortcuts |
| Confusion about entry locations | High | Medium | Clear visual indicators, onboarding, "View Entry" button |
| False positive recognitions | Medium | Medium | Adjust confidence threshold, user feedback loop |
| Too many notification prompts | Medium | High | Smart defaults, "Use AI suggestions", batch prompts |
| Prompt complexity | High | Low | User testing, progressive disclosure, quick actions |

---

## 13. Future Enhancements (Post-MVP)

### Phase 5: Advanced Intelligence

- AI scheduling suggestions based on patterns
- Predictive routing with high confidence auto-routing
- Contextual suggestions ("Add travel time?")
- Smart workload balancing

### Phase 6: Collaboration Features

- Shared date routing
- Team member coordination
- Collaborative planning

### Phase 7: External Integrations

- Calendar app sync (Google, Apple, Outlook)
- Task management integration (Todoist, Asana)
- Email integration

### Phase 8: Advanced NLP

- Multi-language support (20+ languages)
- Complex date expressions
- Smart date correction

---

## 14. Competitive Analysis

### Feature Comparison

| Feature | Our App | GoodNotes 6 | Notability | Google Calendar | Notion | Full Focus Planner |
|---------|---------|-------------|------------|-----------------|--------|--------------------|
| Handwriting Recognition | ✓✓✓ | ✓✓✓ | ✓✓ | ✗ | ✗ | ✗ (paper) |
| Date Recognition | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Time Recognition + Reminders | ✓✓✓ | ✗ | ✗ | ✓✓ | ✓ | ✗ |
| Auto-Routing by Date | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Multi-View Sync | ✓✓✓ | ✗ | ✗ | ✓ | ✓ | ✗ (manual) |
| Text Box Placement | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Natural Language Dates | ✓✓✓ | ✗ | ✗ | ✓✓ | ✓ | ✗ |
| Task Management | ✓✓✓ | ✗ | ✗ | ✓ | ✓✓ | ✓✓ |
| Cross-Out Completion | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✓ (paper) |
| Goal Setting Framework | ✓✓✓ | ✗ | ✗ | ✗ | ✓ | ✓✓✓ |
| Weekly Review System | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✓✓✓ |
| Habit Tracking | ✓✓ | ✗ | ✗ | ✗ | ✓ | ✓✓✓ |
| Daily Big 3 / Prioritization | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✓✓✓ |
| Ritual / Routine Tracking | ✓✓ | ✗ | ✗ | ✗ | ✗ | ✓✓ |
| Task Status Legend | ✓✓✓ | ✗ | ✗ | ✗ | ✗ | ✓✓✓ |
| Rejuvenation Planning | ✓✓ | ✗ | ✗ | ✗ | ✗ | ✓✓✓ |

**Legend:** ✓✓✓ = Excellent, ✓✓ = Good, ✓ = Basic, ✗ = Not available

### Competitive Advantages

1. Only app with intelligent date/time recognition from handwriting
2. Automatic routing with one-tap simplicity
3. Integrated reminder system with smart defaults
4. Write once, appear everywhere content propagation
5. Flexible text placement with scratch area
6. Natural task completion methods
7. Timezone-intelligent calendar management
8. **Full Focus Planner methodology (digital-first):** Goal Detail, Weekly Preview/Review, Daily Big 3, StreakTracker — all with digital automation
9. **Hybrid advantage:** Combines the structured planning framework of paper planners (Full Focus) with the intelligence and automation of digital tools (GoodNotes, Notion)

### Key Insights from Competitive Analysis

**What Full Focus Planner Does Best (Paper):**
- SMARTER goal framework with life categories
- Weekly Preview + After-Action Review cycle
- Daily Big 3 prioritization (forces focus on 3 tasks)
- Task status symbols (Done, Delegate, Defer, Delete, Waiting, Important, Question)
- Habit tracking via StreakTracker grids
- Rejuvenation planning (self-care integration)
- Quarterly countdown (Weeks in Quarter: 13...0)

**What Full Focus Planner Lacks (Our Opportunity):**
- No automatic content propagation between views
- No date recognition or routing
- No reminders or notifications
- No handwriting-to-text conversion
- Manual copying between weekly and daily views
- No search functionality
- No undo/redo
- Cannot reorder or reorganize after writing

**Our Strategy:** Digitize the Full Focus methodology with intelligent automation. Users get the same structured planning framework, but content flows automatically, dates route intelligently, and reminders fire on time. The best of paper planning + the best of digital intelligence.

---

## 15. Metrics & Analytics

### Key Performance Indicators (KPIs)

**Adoption Metrics:**
- % trying date routing within first week: Target 80%+
- % trying reminder feature: Target 70%+
- % becoming regular users: Target 60%+
- Average dated entries per week: Target 5-10
- % using reminders regularly: Target 50%+

**Usage Metrics:**
- Daily active users using routing: Track trend
- Daily active users using reminders: Track trend
- Average routing operations per day: Target 3-5
- Average reminders set per day: Target 2-4
- Most common date/time formats: Track distribution

**Performance Metrics:**
- Date recognition accuracy: Target 95%+
- Time recognition accuracy: Target 95%+
- Routing success rate: Target 99%+
- Notification delivery rate: Target 95%+
- Cross-view sync latency: Target less than 1s

**Quality Metrics:**
- User-reported recognition errors: Target less than 5%
- Routing failures: Target less than 1%
- Missed notifications: Target less than 5%
- Undo routing rate: Target less than 10%
- Edit routing rate: Target less than 15%

**Satisfaction Metrics:**
- Feature rating (1-5 stars): Target 4.5+
- NPS improvement from features: Target +10
- Would recommend: Target 80%+

---

## 16. Appendices

### A. Glossary

| Term | Definition |
|------|-----------|
| **Date Recognition** | System capability to identify date patterns in handwritten or typed text |
| **Time Recognition** | System capability to identify time patterns and trigger reminder prompts |
| **Date Routing** | Process of automatically placing content on specific dates based on recognized dates |
| **Reminder Prompt** | UI that appears when time is detected, allowing user to schedule notifications |
| **Routing Prompt** | User interface that appears when date is recognized |
| **Smart Reminder** | Intelligent notification system with context-aware default timings |
| **Target Date** | The date to which content should be routed |
| **Source View** | The view where content was originally written |
| **Target View** | The view(s) where content appears after routing |
| **Routed Entry** | Content automatically placed on a date via date routing |
| **Natural Language Date** | Relative date expression like "tomorrow", "next week" |
| **Starring** | Action of marking daily content to propagate upward to weekly/monthly views |
| **Text Box** | User-defined area where typed text appears (separate from writing location) |
| **Scratch Area** | Dedicated space for messy handwriting that converts to typed text |
| **Smart Typist** | System that converts handwriting to formatted typed text |
| **Cross-Out** | Gesture recognition for task completion via drawing line through text |
| **Batch Routing** | Routing multiple dated entries simultaneously |
| **Smart Defaults** | AI-suggested reminder times based on entry type |
| **Snooze** | Temporarily postpone a notification for a set time period |
| **Daily Big 3** | The 3 most important tasks for the day, inspired by Full Focus methodology |
| **Weekly Big 3** | The 3 most important priorities for the coming week |
| **Weekly Preview** | Structured weekly planning page with review and forward-planning sections |
| **After-Action Review** | Weekly reflection on wins, progress, and areas for improvement |
| **Goal Detail** | Structured goal-setting page using SMARTER framework with life categories |
| **StreakTracker** | Grid-based habit tracking system (months × days) |
| **Rejuvenation** | Self-care planning section (sleep, eat, move, connect, relax) |
| **Focus Points** | Daily view section for 7 most important tasks (equivalent to Daily Big 3+) |
| **Focus Week** | Weekly view showing 7 day columns with task areas and time blocks |
| **Ritual Checkboxes** | Daily routine tracking (Morning, Evening, Workday Startup, Workday Shutdown) |
| **Task Status Legend** | Symbol system: Done ✓, To Do □, Delegate ↘, Defer →, Delete ✕, Waiting /, Important ★, Question ? |

### B. Date Format Examples

**Supported Formats:**
```
Numeric:
3/20, 03/20, 3/20/25, 03/20/2025
20/3, 20/03, 20/3/25, 20/03/2025 (international)
2025-03-20 (ISO)

Text:
March 20, Mar 20, March 20th, Mar 20th
20 March, 20th of March, 20 Mar
March 20, 2025

Relative:
Today, Tomorrow, Yesterday
Next Monday, This Friday, Last Wednesday
Next week, This week, Last week, Next month
In 3 days, In 2 weeks, In 1 month
3 days from now, 2 weeks later
End of week, End of month, Start of Q2

Ranges:
March 20-25, Mar 20-25, 3/20-3/25
March 20 through March 25
March 20 to 25, 3/20-25
Week of March 20, March (entire month)
```

### C. Time Format Examples

**Supported Formats:**
```
12-Hour:
2pm, 2:30pm, 2:30 PM, 2 o'clock, 2p

24-Hour:
14:00, 14:30, 1430

Contextual:
morning, afternoon, evening, noon, midnight
```

### D. Reminder Timing Patterns

**Smart Defaults by Entry Type:**
```
Meetings/Calls: 15 minutes before
Appointments: 1 hour before + 1 day before
Deadlines: 2 hours before + same day 9am
Events: 1 hour before + 1 day before
Pick-up/Drop-off: 30 minutes before
```

---

**Document Version**: 3.0  
**Last Updated**: February 6, 2025  
**Owner**: Product Team  
**Contributors**: Engineering, Design, User Research, Data Science  
**Status**: Final - Ready for Development (Updated with UI Specifications & Competitive Insights)  
**Next Review**: After Phase 1 Completion

---

*This comprehensive PRD provides the complete vision and specification for a smart digital planner with intelligent date/time recognition, automatic content routing, multi-view synchronization, smart notification reminders, flexible text placement, natural task completion methods, structured goal-setting framework, weekly review system, and proactive task management. The system combines the best structured planning methodology from premium paper planners (Full Focus Planner) with intelligent digital automation — understanding dates and times, routing content automatically, scheduling intelligent reminders, tracking goals and habits, and maintaining consistency across all views — creating a truly intelligent planning experience that ensures users never miss important events and always stay focused on what matters most.*
