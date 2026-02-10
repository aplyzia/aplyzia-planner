'use client';

import { Entry } from '@/types';
import { usePlanner } from '@/store/PlannerContext';
import { formatTime, formatDate } from '@/lib/dateRecognition';
import { cn } from '@/lib/utils';
import { Check, Star, Clock, Trash2, Bell } from 'lucide-react';

interface EntryItemProps {
  entry: Entry;
  showDate?: boolean;
  compact?: boolean;
}

export function EntryItem({ entry, showDate = false, compact = false }: EntryItemProps) {
  const { dispatch, getRemindersForEntry } = usePlanner();
  const reminders = getRemindersForEntry(entry.id);
  const hasActiveReminder = reminders.some((r) => !r.isFired && !r.isDismissed);

  const handleToggleComplete = () => {
    dispatch({ type: 'TOGGLE_ENTRY_COMPLETE', payload: entry.id });

    // If completing, mark all reminders as dismissed
    if (!entry.isCompleted) {
      reminders.forEach((reminder) => {
        dispatch({
          type: 'UPDATE_REMINDER',
          payload: { id: reminder.id, updates: { isDismissed: true } },
        });
      });
    }
  };

  const handleToggleStar = () => {
    dispatch({ type: 'TOGGLE_ENTRY_STAR', payload: entry.id });
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_ENTRY', payload: entry.id });
    dispatch({ type: 'DELETE_REMINDERS_FOR_ENTRY', payload: entry.id });
  };

  return (
    <div
      className={cn(
        'group flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all',
        entry.isCompleted && 'bg-gray-50 opacity-75',
        compact && 'p-2'
      )}
    >
      {/* Checkbox */}
      {entry.hasCheckbox && (
        <button
          onClick={handleToggleComplete}
          className={cn(
            'flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors',
            entry.isCompleted
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-400'
          )}
        >
          {entry.isCompleted && <Check className="w-3 h-3" />}
        </button>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            'text-gray-900',
            entry.isCompleted && 'line-through text-gray-500',
            compact ? 'text-sm' : 'text-base'
          )}
        >
          {entry.content}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-3 mt-1">
          {entry.targetTime && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              {formatTime(entry.targetTime)}
            </span>
          )}
          {showDate && (
            <span className="text-xs text-gray-500">
              {formatDate(entry.targetDate, 'medium')}
            </span>
          )}
          {hasActiveReminder && (
            <span className="flex items-center gap-1 text-xs text-blue-500">
              <Bell className="w-3 h-3" />
              Reminder set
            </span>
          )}
          {entry.entryType !== 'task' && (
            <span
              className={cn(
                'px-2 py-0.5 text-xs rounded-full',
                entry.entryType === 'event'
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-gray-100 text-gray-600'
              )}
            >
              {entry.entryType}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleToggleStar}
          className={cn(
            'p-1.5 rounded hover:bg-gray-100 transition-colors',
            entry.isStarred ? 'text-yellow-500' : 'text-gray-400'
          )}
          title={entry.isStarred ? 'Remove star' : 'Star for weekly/monthly view'}
        >
          <Star className={cn('w-4 h-4', entry.isStarred && 'fill-current')} />
        </button>
        <button
          onClick={handleDelete}
          className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
