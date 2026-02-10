'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { usePlanner } from '@/store/PlannerContext';
import { recognizeDateTime, formatDate, formatTime, getFriendlyDate } from '@/lib/dateRecognition';
import { RecognitionResult, ViewType, ReminderSuggestion, DEFAULT_REMINDER_SUGGESTIONS } from '@/types';
import { cn, generateId } from '@/lib/utils';
import { Plus, Calendar, Clock, Bell, X, ChevronDown, Check } from 'lucide-react';

interface EntryInputProps {
  defaultDate?: Date;
  defaultView?: ViewType;
  onEntryCreated?: () => void;
}

export function EntryInput({ defaultDate, defaultView = 'daily', onEntryCreated }: EntryInputProps) {
  const { state, createEntry, createReminder } = usePlanner();
  const [inputValue, setInputValue] = useState('');
  const [recognition, setRecognition] = useState<RecognitionResult | null>(null);
  const [showRoutingPrompt, setShowRoutingPrompt] = useState(false);
  const [selectedViews, setSelectedViews] = useState<ViewType[]>([defaultView]);
  const [selectedReminders, setSelectedReminders] = useState<number[]>([]);
  const [isTask, setIsTask] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  // Recognize date/time as user types
  useEffect(() => {
    if (inputValue.trim()) {
      const result = recognizeDateTime(inputValue);
      setRecognition(result);

      // Auto-show routing prompt if date found with high confidence
      if (result.dates.length > 0 && result.dates[0].confidence >= 85) {
        // Small delay to avoid flashing
        const timer = setTimeout(() => setShowRoutingPrompt(true), 300);
        return () => clearTimeout(timer);
      }
    } else {
      setRecognition(null);
      setShowRoutingPrompt(false);
    }
  }, [inputValue]);

  // Get suggested reminders based on content
  const getSuggestedReminders = (): ReminderSuggestion[] => {
    const content = inputValue.toLowerCase();

    if (content.includes('meeting') || content.includes('call')) {
      return DEFAULT_REMINDER_SUGGESTIONS.meeting;
    }
    if (content.includes('appointment') || content.includes('doctor') || content.includes('dentist')) {
      return DEFAULT_REMINDER_SUGGESTIONS.appointment;
    }
    if (content.includes('deadline') || content.includes('due') || content.includes('submit')) {
      return DEFAULT_REMINDER_SUGGESTIONS.deadline;
    }
    if (content.includes('event') || content.includes('conference') || content.includes('presentation')) {
      return DEFAULT_REMINDER_SUGGESTIONS.event;
    }
    return DEFAULT_REMINDER_SUGGESTIONS.default;
  };

  const handleSubmit = useCallback(() => {
    if (!inputValue.trim()) return;

    const targetDate = recognition?.dates[0]?.recognizedDate || defaultDate || state.currentDate;
    const targetTime = recognition?.times[0]?.recognizedTime;
    const content = recognition?.cleanedContent || inputValue.trim();

    // Create the entry
    const entry = createEntry({
      content,
      entryType: isTask ? 'task' : 'event',
      targetDate,
      targetTime,
      hasCheckbox: isTask,
      isCompleted: false,
      isStarred: false,
      hasReminder: selectedReminders.length > 0,
      viewVisibility: selectedViews,
      sourceView: defaultView,
    });

    // Create reminders if time is set and reminders are selected
    if (targetTime && selectedReminders.length > 0) {
      const suggestions = getSuggestedReminders();
      selectedReminders.forEach((offset) => {
        const reminderTime = new Date(targetDate);
        const [hours, minutes] = targetTime.split(':').map(Number);
        reminderTime.setHours(hours, minutes, 0, 0);
        reminderTime.setMinutes(reminderTime.getMinutes() - offset);

        createReminder({
          entryId: entry.id,
          reminderTime,
          offsetMinutes: offset,
          offsetType: offset >= 1440 ? 'days' : offset >= 60 ? 'hours' : 'minutes',
          notificationTitle: entry.content.slice(0, 50),
          notificationBody: `${formatTime(targetTime)} - ${entry.content}`,
          isFired: false,
          isDismissed: false,
          isSnoozed: false,
        });
      });
    }

    // Reset form
    setInputValue('');
    setRecognition(null);
    setShowRoutingPrompt(false);
    setSelectedViews([defaultView]);
    setSelectedReminders([]);
    onEntryCreated?.();
  }, [inputValue, recognition, defaultDate, state.currentDate, selectedViews, selectedReminders, isTask, defaultView, createEntry, createReminder, onEntryCreated]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const toggleView = (view: ViewType) => {
    setSelectedViews((prev) =>
      prev.includes(view) ? prev.filter((v) => v !== view) : [...prev, view]
    );
  };

  const toggleReminder = (offset: number) => {
    setSelectedReminders((prev) =>
      prev.includes(offset) ? prev.filter((o) => o !== offset) : [...prev, offset]
    );
  };

  const suggestedReminders = getSuggestedReminders();
  const hasRecognizedDate = recognition?.dates && recognition.dates.length > 0;
  const hasRecognizedTime = recognition?.times && recognition.times.length > 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Main Input */}
      <div className="flex items-center gap-3 p-4">
        <button
          onClick={() => setIsTask(!isTask)}
          className={cn(
            'flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors',
            isTask
              ? 'border-blue-500 bg-blue-50'
              : 'border-purple-500 bg-purple-50'
          )}
          title={isTask ? 'Task (click for Event)' : 'Event (click for Task)'}
        >
          {isTask ? (
            <Check className="w-3 h-3 text-blue-500" />
          ) : (
            <Calendar className="w-3 h-3 text-purple-500" />
          )}
        </button>

        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a task... (e.g., 'March 20, 2pm - Team meeting')"
          className="flex-1 text-gray-900 placeholder-gray-400 focus:outline-none text-base"
        />

        <button
          onClick={handleSubmit}
          disabled={!inputValue.trim()}
          className={cn(
            'flex-shrink-0 p-2 rounded-lg transition-colors',
            inputValue.trim()
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          )}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Recognition Results */}
      {(hasRecognizedDate || hasRecognizedTime) && showRoutingPrompt && (
        <div className="border-t border-gray-100 bg-gray-50 p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex flex-wrap items-center gap-2">
              {hasRecognizedDate && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                  <Calendar className="w-3.5 h-3.5" />
                  {getFriendlyDate(recognition.dates[0].recognizedDate)}
                </span>
              )}
              {hasRecognizedTime && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTime(recognition.times[0].recognizedTime)}
                </span>
              )}
            </div>
            <button
              onClick={() => setShowRoutingPrompt(false)}
              className="p-1 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* View Selection */}
          <div className="mb-3">
            <p className="text-xs font-medium text-gray-500 mb-2">Add to views:</p>
            <div className="flex flex-wrap gap-2">
              {(['daily', 'weekly', 'monthly'] as ViewType[]).map((view) => (
                <button
                  key={view}
                  onClick={() => toggleView(view)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-lg border transition-colors capitalize',
                    selectedViews.includes(view)
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  )}
                >
                  {view}
                </button>
              ))}
            </div>
          </div>

          {/* Reminder Selection (only if time detected) */}
          {hasRecognizedTime && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1">
                <Bell className="w-3.5 h-3.5" />
                Set reminders:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestedReminders.map((suggestion) => (
                  <button
                    key={suggestion.offsetMinutes}
                    onClick={() => toggleReminder(suggestion.offsetMinutes)}
                    className={cn(
                      'px-3 py-1.5 text-sm rounded-lg border transition-colors',
                      selectedReminders.includes(suggestion.offsetMinutes)
                        ? 'bg-green-500 text-white border-green-500'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300',
                      suggestion.isDefault && !selectedReminders.includes(suggestion.offsetMinutes) && 'border-green-200'
                    )}
                  >
                    {suggestion.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Cleaned content preview */}
          {recognition?.cleanedContent && recognition.cleanedContent !== inputValue && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Entry will be saved as: <span className="font-medium text-gray-700">{recognition.cleanedContent}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
