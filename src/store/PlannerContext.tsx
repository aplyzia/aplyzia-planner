'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  Entry,
  Reminder,
  TextBox,
  ViewType,
  PlannerSettings,
  RoutingPromptData,
  EntryType,
} from '@/types';
import { generateId, isSameDay, isSameWeek, isSameMonth } from '@/lib/utils';

// State interface
interface PlannerState {
  entries: Entry[];
  reminders: Reminder[];
  textBoxes: TextBox[];
  currentView: ViewType;
  currentDate: Date;
  selectedEntryId?: string;
  routingPrompt?: RoutingPromptData;
  settings: PlannerSettings;
  isInitialized: boolean;
}

// Action types
type PlannerAction =
  | { type: 'SET_INITIALIZED'; payload: boolean }
  | { type: 'SET_VIEW'; payload: ViewType }
  | { type: 'SET_DATE'; payload: Date }
  | { type: 'ADD_ENTRY'; payload: Entry }
  | { type: 'UPDATE_ENTRY'; payload: { id: string; updates: Partial<Entry> } }
  | { type: 'DELETE_ENTRY'; payload: string }
  | { type: 'TOGGLE_ENTRY_COMPLETE'; payload: string }
  | { type: 'TOGGLE_ENTRY_STAR'; payload: string }
  | { type: 'ADD_REMINDER'; payload: Reminder }
  | { type: 'UPDATE_REMINDER'; payload: { id: string; updates: Partial<Reminder> } }
  | { type: 'DELETE_REMINDER'; payload: string }
  | { type: 'DELETE_REMINDERS_FOR_ENTRY'; payload: string }
  | { type: 'ADD_TEXT_BOX'; payload: TextBox }
  | { type: 'UPDATE_TEXT_BOX'; payload: { id: string; updates: Partial<TextBox> } }
  | { type: 'DELETE_TEXT_BOX'; payload: string }
  | { type: 'SET_ACTIVE_TEXT_BOX'; payload: { pageId: string; textBoxId: string } }
  | { type: 'SET_ROUTING_PROMPT'; payload: RoutingPromptData | undefined }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<PlannerSettings> }
  | { type: 'LOAD_STATE'; payload: Partial<PlannerState> };

// Default settings
const defaultSettings: PlannerSettings = {
  dateFormat: 'US',
  timeFormat: '12h',
  defaultView: 'daily',
  navigationDirection: 'horizontal',
  enableReminders: true,
  defaultReminderMinutes: 60,
  showCompletedTasks: true,
  autoRouteHighConfidence: false,
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};

// Initial state
const initialState: PlannerState = {
  entries: [],
  reminders: [],
  textBoxes: [],
  currentView: 'daily',
  currentDate: new Date(),
  settings: defaultSettings,
  isInitialized: false,
};

// Reducer
function plannerReducer(state: PlannerState, action: PlannerAction): PlannerState {
  switch (action.type) {
    case 'SET_INITIALIZED':
      return { ...state, isInitialized: action.payload };

    case 'SET_VIEW':
      return { ...state, currentView: action.payload };

    case 'SET_DATE':
      return { ...state, currentDate: action.payload };

    case 'ADD_ENTRY':
      return { ...state, entries: [...state.entries, action.payload] };

    case 'UPDATE_ENTRY':
      return {
        ...state,
        entries: state.entries.map((entry) =>
          entry.id === action.payload.id
            ? { ...entry, ...action.payload.updates, updatedAt: new Date() }
            : entry
        ),
      };

    case 'DELETE_ENTRY':
      return {
        ...state,
        entries: state.entries.filter((entry) => entry.id !== action.payload),
      };

    case 'TOGGLE_ENTRY_COMPLETE':
      return {
        ...state,
        entries: state.entries.map((entry) =>
          entry.id === action.payload
            ? {
                ...entry,
                isCompleted: !entry.isCompleted,
                completedAt: !entry.isCompleted ? new Date() : undefined,
                updatedAt: new Date(),
              }
            : entry
        ),
      };

    case 'TOGGLE_ENTRY_STAR':
      return {
        ...state,
        entries: state.entries.map((entry) =>
          entry.id === action.payload
            ? { ...entry, isStarred: !entry.isStarred, updatedAt: new Date() }
            : entry
        ),
      };

    case 'ADD_REMINDER':
      return { ...state, reminders: [...state.reminders, action.payload] };

    case 'UPDATE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.map((reminder) =>
          reminder.id === action.payload.id
            ? { ...reminder, ...action.payload.updates }
            : reminder
        ),
      };

    case 'DELETE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.filter((reminder) => reminder.id !== action.payload),
      };

    case 'DELETE_REMINDERS_FOR_ENTRY':
      return {
        ...state,
        reminders: state.reminders.filter(
          (reminder) => reminder.entryId !== action.payload
        ),
      };

    case 'ADD_TEXT_BOX':
      return { ...state, textBoxes: [...state.textBoxes, action.payload] };

    case 'UPDATE_TEXT_BOX':
      return {
        ...state,
        textBoxes: state.textBoxes.map((box) =>
          box.id === action.payload.id
            ? { ...box, ...action.payload.updates }
            : box
        ),
      };

    case 'DELETE_TEXT_BOX':
      return {
        ...state,
        textBoxes: state.textBoxes.filter((box) => box.id !== action.payload),
      };

    case 'SET_ACTIVE_TEXT_BOX':
      return {
        ...state,
        textBoxes: state.textBoxes.map((box) =>
          box.pageId === action.payload.pageId
            ? { ...box, isActive: box.id === action.payload.textBoxId }
            : box
        ),
      };

    case 'SET_ROUTING_PROMPT':
      return { ...state, routingPrompt: action.payload };

    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    case 'LOAD_STATE':
      return {
        ...state,
        ...action.payload,
        // Convert date strings back to Date objects
        entries: (action.payload.entries || []).map((entry: Entry) => ({
          ...entry,
          createdAt: new Date(entry.createdAt),
          updatedAt: new Date(entry.updatedAt),
          targetDate: new Date(entry.targetDate),
          completedAt: entry.completedAt ? new Date(entry.completedAt) : undefined,
        })),
        reminders: (action.payload.reminders || []).map((reminder: Reminder) => ({
          ...reminder,
          reminderTime: new Date(reminder.reminderTime),
          createdAt: new Date(reminder.createdAt),
          snoozeUntil: reminder.snoozeUntil ? new Date(reminder.snoozeUntil) : undefined,
        })),
        textBoxes: (action.payload.textBoxes || []).map((box: TextBox) => ({
          ...box,
          pageDate: new Date(box.pageDate),
        })),
        currentDate: action.payload.currentDate
          ? new Date(action.payload.currentDate)
          : new Date(),
        isInitialized: true,
      };

    default:
      return state;
  }
}

// Context
interface PlannerContextType {
  state: PlannerState;
  dispatch: React.Dispatch<PlannerAction>;
  // Helper functions
  getEntriesForDate: (date: Date) => Entry[];
  getEntriesForWeek: (date: Date) => Entry[];
  getEntriesForMonth: (date: Date) => Entry[];
  getRemindersForEntry: (entryId: string) => Reminder[];
  getUpcomingReminders: () => Reminder[];
  createEntry: (entry: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>) => Entry;
  createReminder: (reminder: Omit<Reminder, 'id' | 'createdAt'>) => Reminder;
}

const PlannerContext = createContext<PlannerContextType | null>(null);

// Storage key
const STORAGE_KEY = 'smart-planner-state';

// Provider
export function PlannerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(plannerReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } else {
        dispatch({ type: 'SET_INITIALIZED', payload: true });
      }
    } catch (error) {
      console.error('Failed to load state from localStorage:', error);
      dispatch({ type: 'SET_INITIALIZED', payload: true });
    }
  }, []);

  // Save state to localStorage when it changes
  useEffect(() => {
    if (state.isInitialized) {
      try {
        const stateToSave = {
          entries: state.entries,
          reminders: state.reminders,
          textBoxes: state.textBoxes,
          settings: state.settings,
          currentDate: state.currentDate,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      } catch (error) {
        console.error('Failed to save state to localStorage:', error);
      }
    }
  }, [state]);

  // Helper functions
  const getEntriesForDate = (date: Date): Entry[] => {
    return state.entries.filter((entry) => {
      const matchesDate = isSameDay(entry.targetDate, date);
      const isVisible = entry.viewVisibility.includes('daily');
      return matchesDate && isVisible;
    });
  };

  const getEntriesForWeek = (date: Date): Entry[] => {
    return state.entries.filter((entry) => {
      const matchesWeek = isSameWeek(entry.targetDate, date);
      const isVisible = entry.viewVisibility.includes('weekly');
      // Also include starred daily entries
      const isStarredDaily =
        entry.isStarred &&
        entry.sourceView === 'daily' &&
        matchesWeek;
      return (matchesWeek && isVisible) || isStarredDaily;
    });
  };

  const getEntriesForMonth = (date: Date): Entry[] => {
    return state.entries.filter((entry) => {
      const matchesMonth = isSameMonth(entry.targetDate, date);
      const isVisible = entry.viewVisibility.includes('monthly');
      // Also include starred entries from daily/weekly
      const isStarred =
        entry.isStarred &&
        (entry.sourceView === 'daily' || entry.sourceView === 'weekly') &&
        matchesMonth;
      return (matchesMonth && isVisible) || isStarred;
    });
  };

  const getRemindersForEntry = (entryId: string): Reminder[] => {
    return state.reminders.filter((reminder) => reminder.entryId === entryId);
  };

  const getUpcomingReminders = (): Reminder[] => {
    const now = new Date();
    return state.reminders
      .filter(
        (reminder) =>
          !reminder.isFired &&
          !reminder.isDismissed &&
          new Date(reminder.reminderTime) > now
      )
      .sort(
        (a, b) =>
          new Date(a.reminderTime).getTime() - new Date(b.reminderTime).getTime()
      );
  };

  const createEntry = (
    entryData: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>
  ): Entry => {
    const entry: Entry = {
      ...entryData,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_ENTRY', payload: entry });
    return entry;
  };

  const createReminder = (
    reminderData: Omit<Reminder, 'id' | 'createdAt'>
  ): Reminder => {
    const reminder: Reminder = {
      ...reminderData,
      id: generateId(),
      createdAt: new Date(),
    };
    dispatch({ type: 'ADD_REMINDER', payload: reminder });
    return reminder;
  };

  const value: PlannerContextType = {
    state,
    dispatch,
    getEntriesForDate,
    getEntriesForWeek,
    getEntriesForMonth,
    getRemindersForEntry,
    getUpcomingReminders,
    createEntry,
    createReminder,
  };

  return (
    <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
  );
}

// Hook
export function usePlanner() {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error('usePlanner must be used within a PlannerProvider');
  }
  return context;
}
