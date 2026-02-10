'use client';

import { usePlanner } from '@/store/PlannerContext';
import { isToday } from '@/lib/dateRecognition';
import { cn } from '@/lib/utils';

const MONTHS = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL',
  'MAY', 'JUNE', 'JULY', 'AUGUST',
  'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface MiniCalendarProps {
  year: number;
  month: number;
  onDayClick: (date: Date) => void;
  onMonthClick: (month: number) => void;
}

function MiniCalendar({ year, month, onDayClick, onMonthClick }: MiniCalendarProps) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();

  // Create array for the calendar grid
  const calendarDays: (number | null)[] = [];

  // Add empty cells for days before the first of the month
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push(null);
  }

  // Add the days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Pad to complete the last row
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  return (
    <div className="p-3">
      {/* Month Name */}
      <button
        onClick={() => onMonthClick(month)}
        className="text-[12px] font-medium text-[#1A1A1A] tracking-wide mb-2 hover:text-[#6B6B6B] transition-colors"
      >
        {MONTHS[month]}
      </button>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-0 mb-1">
        {DAYS_SHORT.map((day) => (
          <div
            key={day}
            className="text-[9px] text-[#9A9A9A] text-center py-0.5"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-0">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="h-5" />;
          }

          const date = new Date(year, month, day);
          const today = isToday(date);

          return (
            <button
              key={`day-${day}`}
              onClick={() => onDayClick(date)}
              className={cn(
                'h-5 text-[10px] flex items-center justify-center transition-colors',
                today
                  ? 'font-bold text-[#1A1A1A] bg-[#EDE8DF] rounded-full'
                  : 'text-[#6B6B6B] hover:text-[#1A1A1A]'
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function YearlyView() {
  const { state, dispatch } = usePlanner();
  const { currentDate } = state;
  const year = currentDate.getFullYear();

  const handleDayClick = (date: Date) => {
    dispatch({ type: 'SET_DATE', payload: date });
    dispatch({ type: 'SET_VIEW', payload: 'daily' });
  };

  const handleMonthClick = (month: number) => {
    const newDate = new Date(year, month, 1);
    dispatch({ type: 'SET_DATE', payload: newDate });
    dispatch({ type: 'SET_VIEW', payload: 'monthly' });
  };

  return (
    <div className="bg-[#F7F3EB] rounded-2xl p-6 min-h-[calc(100vh-120px)] animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[32px] font-bold text-[#1A1A1A] tracking-tight">
          {year}
        </h1>
      </div>

      {/* 12 Mini Calendars Grid - 4 columns x 3 rows */}
      <div className="grid grid-cols-4 gap-4">
        {MONTHS.map((_, monthIndex) => (
          <MiniCalendar
            key={monthIndex}
            year={year}
            month={monthIndex}
            onDayClick={handleDayClick}
            onMonthClick={handleMonthClick}
          />
        ))}
      </div>
    </div>
  );
}
