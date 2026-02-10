'use client';

import { useState } from 'react';
import { usePlanner } from '@/store/PlannerContext';
import { cn } from '@/lib/utils';

const MONTHS = [
  { short: 'JAN', full: 'January', index: 0 },
  { short: 'FEB', full: 'February', index: 1 },
  { short: 'MAR', full: 'March', index: 2 },
  { short: 'APR', full: 'April', index: 3 },
  { short: 'MAY', full: 'May', index: 4 },
  { short: 'JUN', full: 'June', index: 5 },
  { short: 'JUL', full: 'July', index: 6 },
  { short: 'AUG', full: 'August', index: 7 },
  { short: 'SEP', full: 'September', index: 8 },
  { short: 'OCT', full: 'October', index: 9 },
  { short: 'NOV', full: 'November', index: 10 },
  { short: 'DEC', full: 'December', index: 11 },
];

export function Sidebar() {
  const { state, dispatch } = usePlanner();
  const { currentDate, currentView } = state;
  const [expandedMonth, setExpandedMonth] = useState<number | null>(null);

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const navigateToYear = () => {
    dispatch({ type: 'SET_VIEW', payload: 'yearly' as any });
  };

  const navigateToMonth = (monthIndex: number) => {
    const newDate = new Date(currentYear, monthIndex, 1);
    dispatch({ type: 'SET_DATE', payload: newDate });
    dispatch({ type: 'SET_VIEW', payload: 'monthly' });
  };

  const navigateToWeek = (monthIndex: number, weekNumber: number) => {
    // Calculate the date for the start of the specified week
    const firstOfMonth = new Date(currentYear, monthIndex, 1);
    const firstDayOfWeek = firstOfMonth.getDay();
    const startOfFirstWeek = new Date(firstOfMonth);
    startOfFirstWeek.setDate(1 - firstDayOfWeek);

    const weekStart = new Date(startOfFirstWeek);
    weekStart.setDate(weekStart.getDate() + (weekNumber - 1) * 7);

    dispatch({ type: 'SET_DATE', payload: weekStart });
    dispatch({ type: 'SET_VIEW', payload: 'weekly' });
    setExpandedMonth(null);
  };

  const toggleMonthExpand = (monthIndex: number) => {
    if (expandedMonth === monthIndex) {
      setExpandedMonth(null);
    } else {
      setExpandedMonth(monthIndex);
    }
  };

  const getWeeksInMonth = (monthIndex: number): number => {
    const year = currentYear;
    const firstOfMonth = new Date(year, monthIndex, 1);
    const lastOfMonth = new Date(year, monthIndex + 1, 0);

    const firstWeekDay = firstOfMonth.getDay();
    const totalDays = lastOfMonth.getDate();

    return Math.ceil((totalDays + firstWeekDay) / 7);
  };

  return (
    <aside className="w-[60px] bg-[#FAFAF5] border-r border-[#E8E2D6] flex flex-col h-full">
      {/* Year */}
      <button
        onClick={navigateToYear}
        className={cn(
          'w-full py-4 text-center text-sm font-medium border-b border-[#EDE8DF] transition-colors',
          currentView === 'yearly' as any
            ? 'text-[#1A1A1A] bg-[#F7F3EB] font-bold'
            : 'text-[#6B6B6B] hover:bg-[#EDE8DF]'
        )}
      >
        {currentYear.toString().slice(-2)}
      </button>

      {/* Months */}
      <div className="flex-1 overflow-y-auto">
        {MONTHS.map((month) => (
          <div key={month.index}>
            <button
              onClick={() => {
                navigateToMonth(month.index);
                toggleMonthExpand(month.index);
              }}
              className={cn(
                'w-full py-3 text-center text-[11px] font-medium tracking-wide border-b border-[#EDE8DF] transition-colors',
                currentMonth === month.index && currentView === 'monthly'
                  ? 'text-[#1A1A1A] bg-[#F7F3EB] font-bold'
                  : 'text-[#6B6B6B] hover:bg-[#EDE8DF]'
              )}
            >
              {month.short}
            </button>

            {/* Week Pills (expanded) */}
            {expandedMonth === month.index && (
              <div className="bg-[#FAFAF5] py-2 px-1 space-y-1 border-b border-[#EDE8DF]">
                {Array.from({ length: getWeeksInMonth(month.index) }, (_, i) => i + 1).map(
                  (weekNum) => (
                    <button
                      key={weekNum}
                      onClick={() => navigateToWeek(month.index, weekNum)}
                      className="w-full py-1.5 text-[10px] font-medium bg-[#A8A8A8] text-white rounded-md hover:bg-[#2A2A2A] transition-colors"
                    >
                      W{String(weekNum).padStart(2, '0')}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Notes */}
      <button
        className={cn(
          'w-full py-3 text-center text-[11px] font-medium tracking-wide border-t border-[#E8E2D6] transition-colors',
          'text-[#6B6B6B] hover:bg-[#EDE8DF]'
        )}
      >
        NOTE
      </button>
    </aside>
  );
}
