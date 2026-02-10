'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { usePlanner } from '@/store/PlannerContext';
import { isToday } from '@/lib/dateRecognition';
import { getStartOfWeek, cn } from '@/lib/utils';

const DAYS_SHORT = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const TIME_SLOTS = ['05', '07', '09', '11', '01', '03', '05', '07', '09', '11', '01'];

// Helper to get week key for localStorage
const getWeekKey = (date: Date) => {
  const start = getStartOfWeek(date);
  // Adjust to Monday start
  const monday = new Date(start);
  monday.setDate(monday.getDate() + 1);
  if (start.getDay() === 0) {
    monday.setDate(monday.getDate() - 7);
  }
  return `${monday.getFullYear()}-W${String(getWeekNumber(monday)).padStart(2, '0')}`;
};

// Calculate week number
const getWeekNumber = (date: Date): number => {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
};

// Storage key prefix
const WEEKLY_STORAGE_PREFIX = 'smart-planner-weekly-';

interface WeeklyData {
  tasks: Record<string, string[]>; // dayKey -> array of 5 tasks
  timeBlocks: Record<string, Record<string, string>>; // dayKey -> { timeSlot: content }
}

const getEmptyWeeklyData = (): WeeklyData => ({
  tasks: {},
  timeBlocks: {},
});

export function WeeklyView() {
  const { state, dispatch } = usePlanner();
  const { currentDate } = state;

  // Get week days starting from Monday
  const getWeekDaysFromMonday = (date: Date): Date[] => {
    const start = getStartOfWeek(date);
    const monday = new Date(start);
    monday.setDate(monday.getDate() + 1);
    if (start.getDay() === 0) {
      monday.setDate(monday.getDate() - 7);
    }

    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const weekDays = getWeekDaysFromMonday(currentDate);
  const weekKey = getWeekKey(currentDate);
  const weekNumber = getWeekNumber(currentDate);

  const [data, setData] = useState<WeeklyData>(getEmptyWeeklyData());
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load data when week changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(WEEKLY_STORAGE_PREFIX + weekKey);
      if (saved) {
        setData(JSON.parse(saved));
      } else {
        setData(getEmptyWeeklyData());
      }
    } catch (error) {
      console.error('Failed to load weekly data:', error);
      setData(getEmptyWeeklyData());
    }
  }, [weekKey]);

  // Save data with debounce
  const saveData = useCallback((newData: WeeklyData) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(WEEKLY_STORAGE_PREFIX + weekKey, JSON.stringify(newData));
      } catch (error) {
        console.error('Failed to save weekly data:', error);
      }
    }, 500);
  }, [weekKey]);

  // Get day key for storage
  const getDayKey = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  // Update task for a day
  const updateTask = (dayKey: string, taskIndex: number, content: string) => {
    setData(prev => {
      const dayTasks = prev.tasks[dayKey] || Array(5).fill('');
      const newTasks = [...dayTasks];
      newTasks[taskIndex] = content;
      const newData = {
        ...prev,
        tasks: { ...prev.tasks, [dayKey]: newTasks }
      };
      saveData(newData);
      return newData;
    });
  };

  // Update time block for a day
  const updateTimeBlock = (dayKey: string, timeSlot: string, content: string) => {
    setData(prev => {
      const dayTimeBlocks = prev.timeBlocks[dayKey] || {};
      const newData = {
        ...prev,
        timeBlocks: {
          ...prev.timeBlocks,
          [dayKey]: { ...dayTimeBlocks, [timeSlot]: content }
        }
      };
      saveData(newData);
      return newData;
    });
  };

  // Force save on blur
  const handleBlur = () => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    try {
      localStorage.setItem(WEEKLY_STORAGE_PREFIX + weekKey, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save weekly data:', error);
    }
  };

  const handleDayClick = (date: Date) => {
    dispatch({ type: 'SET_DATE', payload: date });
    dispatch({ type: 'SET_VIEW', payload: 'daily' });
  };

  return (
    <div className="bg-[#F7F3EB] rounded-2xl p-6 min-h-[calc(100vh-120px)] animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="flex items-baseline gap-3">
          <span className="text-[32px] font-bold text-[#1A1A1A] tracking-tight">FOCUS WEEK</span>
          <span className="text-[32px] font-normal text-[#1A1A1A]">{String(weekNumber).padStart(2, '0')}</span>
        </h1>
      </div>

      {/* Week Grid */}
      <div className="border border-[#E8E2D6] rounded-sm overflow-hidden">
        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-[#E8E2D6]">
          {weekDays.map((day, index) => {
            const today = isToday(day);
            return (
              <div
                key={day.toISOString()}
                onClick={() => handleDayClick(day)}
                className={cn(
                  'p-3 text-center cursor-pointer transition-colors border-r border-[#E8E2D6] last:border-r-0',
                  today ? 'bg-[#EDE8DF]' : 'hover:bg-[#EDE8DF]/50'
                )}
              >
                <div className="text-[11px] font-medium text-[#6B6B6B] uppercase tracking-wide">
                  {DAYS_SHORT[index]}
                </div>
                <div className={cn(
                  'text-lg font-bold',
                  today ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]'
                )}>
                  {day.getDate()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Task Area (Upper Section) */}
        <div className="grid grid-cols-7 border-b border-[#E8E2D6]">
          {weekDays.map((day) => {
            const dayKey = getDayKey(day);
            const dayTasks = data.tasks[dayKey] || Array(5).fill('');
            return (
              <div
                key={`tasks-${day.toISOString()}`}
                className="border-r border-[#E8E2D6] last:border-r-0 min-h-[180px]"
              >
                {/* 5 ruled lines for tasks */}
                {Array(5).fill(null).map((_, i) => (
                  <div
                    key={i}
                    className="h-9 border-b border-[#EDE8DF] px-2 flex items-center"
                  >
                    <input
                      type="text"
                      value={dayTasks[i] || ''}
                      onChange={(e) => updateTask(dayKey, i, e.target.value)}
                      onBlur={handleBlur}
                      className="w-full bg-transparent text-xs outline-none text-[#1A1A1A] placeholder:text-[#D8D2C8]"
                      placeholder=""
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Time Block Grid (Lower Section) */}
        <div>
          {TIME_SLOTS.map((time, rowIndex) => (
            <div key={`${time}-${rowIndex}`} className="grid grid-cols-[40px_repeat(7,1fr)] border-b border-[#E8E2D6] last:border-b-0">
              {/* Time Label */}
              <div className="text-[11px] text-[#9A9A9A] flex items-center justify-center border-r border-[#E8E2D6] h-9">
                {time}
              </div>
              {/* Day Cells */}
              {weekDays.map((day) => {
                const dayKey = getDayKey(day);
                const timeSlotKey = `${time}-${rowIndex}`;
                const dayTimeBlocks = data.timeBlocks[dayKey] || {};
                return (
                  <div
                    key={`${day.toISOString()}-${time}-${rowIndex}`}
                    className="border-r border-[#E8E2D6] last:border-r-0 h-9"
                  >
                    <input
                      type="text"
                      value={dayTimeBlocks[timeSlotKey] || ''}
                      onChange={(e) => updateTimeBlock(dayKey, timeSlotKey, e.target.value)}
                      onBlur={handleBlur}
                      className="w-full h-full bg-transparent text-xs outline-none text-[#1A1A1A] px-2"
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
