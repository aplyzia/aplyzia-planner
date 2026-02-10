// Core types for Smart Digital Planner

export type EntryType = 'task' | 'event' | 'note';
export type ViewType = 'daily' | 'weekly' | 'monthly' | 'yearly';
export type TaskStatus = 'active' | 'in_progress' | 'completed' | 'deferred';
export type ReminderOffsetType = 'minutes' | 'hours' | 'days' | 'weeks';
export type FontPreset = 1 | 2 | 3;
export type TextAlignment = 'left' | 'center' | 'right' | 'justify';

// Entry - Core content unit
export interface Entry {
  id: string;
  content: string;
  entryType: EntryType;
  createdAt: Date;
  updatedAt: Date;
  targetDate: Date;
  targetTime?: string; // HH:mm format
  hasCheckbox: boolean;
  isCompleted: boolean;
  completedAt?: Date;
  isStarred: boolean;
  hasReminder: boolean;
  textBoxId?: string; // Which text box this entry belongs to
  viewVisibility: ViewType[]; // Which views this entry is visible in
  sourceView: ViewType; // Where the entry was originally created
  originalTimezone?: string;
}

// Routing Record - Tracks where entries have been routed
export interface RoutingRecord {
  id: string;
  entryId: string;
  targetDate: Date;
  viewType: ViewType;
  routedAt: Date;
}

// Reminder - Notification scheduling
export interface Reminder {
  id: string;
  entryId: string;
  reminderTime: Date;
  offsetMinutes: number;
  offsetType: ReminderOffsetType;
  notificationTitle: string;
  notificationBody: string;
  isFired: boolean;
  isDismissed: boolean;
  isSnoozed: boolean;
  snoozeUntil?: Date;
  createdAt: Date;
}

// Text Box - Content placement containers
export interface TextBox {
  id: string;
  pageId: string;
  pageDate: Date;
  viewType: ViewType;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  fontPreset: FontPreset;
  label?: string;
  alignment: TextAlignment;
  isActive: boolean;
  autoExpand: boolean;
  backgroundColor?: string;
  borderColor?: string;
  receivesStarredContent: boolean; // For cross-view propagation
  contentFilter?: EntryType[]; // Filter what types of content this box receives
}

// Page - Container for a specific date/view
export interface Page {
  id: string;
  date: Date;
  viewType: ViewType;
  textBoxes: TextBox[];
  zoomLevel: number;
}

// Date Recognition Result
export interface DateRecognitionResult {
  originalText: string;
  recognizedDate: Date;
  confidence: number;
  dateFormat: string;
  isRelative: boolean;
  startIndex: number;
  endIndex: number;
}

// Time Recognition Result
export interface TimeRecognitionResult {
  originalText: string;
  recognizedTime: string; // HH:mm format
  confidence: number;
  is24Hour: boolean;
  isContextual: boolean; // "morning", "afternoon", etc.
  startIndex: number;
  endIndex: number;
}

// Combined Recognition Result
export interface RecognitionResult {
  text: string;
  dates: DateRecognitionResult[];
  times: TimeRecognitionResult[];
  cleanedContent: string; // Content with dates/times removed
}

// Routing Prompt Data
export interface RoutingPromptData {
  entry: Partial<Entry>;
  recognizedDate: DateRecognitionResult;
  recognizedTime?: TimeRecognitionResult;
  suggestedViews: ViewType[];
  suggestedReminders: ReminderSuggestion[];
}

// Reminder Suggestion
export interface ReminderSuggestion {
  label: string;
  offsetMinutes: number;
  isDefault: boolean;
}

// App State
export interface PlannerState {
  entries: Entry[];
  reminders: Reminder[];
  textBoxes: TextBox[];
  pages: Page[];
  currentView: ViewType;
  currentDate: Date;
  selectedEntryId?: string;
  routingPrompt?: RoutingPromptData;
  settings: PlannerSettings;
}

// Settings
export interface PlannerSettings {
  dateFormat: 'US' | 'International' | 'ISO';
  timeFormat: '12h' | '24h';
  defaultView: ViewType;
  navigationDirection: 'vertical' | 'horizontal';
  enableReminders: boolean;
  defaultReminderMinutes: number;
  showCompletedTasks: boolean;
  autoRouteHighConfidence: boolean;
  timezone: string;
}

// Font Preset Configuration
export interface FontPresetConfig {
  id: FontPreset;
  name: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  lineHeight: number;
}

// Default font presets
export const DEFAULT_FONT_PRESETS: FontPresetConfig[] = [
  {
    id: 1,
    name: 'Headers',
    fontFamily: 'Inter, sans-serif',
    fontSize: 18,
    fontWeight: 700,
    color: '#1e3a5f',
    lineHeight: 1.4,
  },
  {
    id: 2,
    name: 'Body',
    fontFamily: 'Inter, sans-serif',
    fontSize: 14,
    fontWeight: 400,
    color: '#1f2937',
    lineHeight: 1.5,
  },
  {
    id: 3,
    name: 'Notes',
    fontFamily: 'Georgia, serif',
    fontSize: 12,
    fontWeight: 300,
    color: '#4b5563',
    lineHeight: 1.6,
  },
];

// Default reminder suggestions by entry type
export const DEFAULT_REMINDER_SUGGESTIONS: Record<string, ReminderSuggestion[]> = {
  meeting: [
    { label: '15 minutes before', offsetMinutes: 15, isDefault: true },
    { label: '30 minutes before', offsetMinutes: 30, isDefault: false },
    { label: '1 hour before', offsetMinutes: 60, isDefault: false },
  ],
  appointment: [
    { label: '1 hour before', offsetMinutes: 60, isDefault: true },
    { label: '1 day before', offsetMinutes: 1440, isDefault: true },
  ],
  deadline: [
    { label: '2 hours before', offsetMinutes: 120, isDefault: true },
    { label: 'Same day 9 AM', offsetMinutes: -1, isDefault: true }, // Special handling
  ],
  event: [
    { label: '1 hour before', offsetMinutes: 60, isDefault: true },
    { label: '1 day before', offsetMinutes: 1440, isDefault: false },
  ],
  default: [
    { label: '15 minutes before', offsetMinutes: 15, isDefault: false },
    { label: '30 minutes before', offsetMinutes: 30, isDefault: false },
    { label: '1 hour before', offsetMinutes: 60, isDefault: true },
    { label: '1 day before', offsetMinutes: 1440, isDefault: false },
  ],
};
