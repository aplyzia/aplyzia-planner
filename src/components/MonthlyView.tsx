'use client';

import { usePlanner } from '@/store/PlannerContext';
import { isToday } from '@/lib/dateRecognition';
import { getDaysInMonth, getStartOfMonth, cn } from '@/lib/utils';

const DAYS_FULL = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const MONTHS_FULL = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

export function MonthlyView() {
  const { state, dispatch } = usePlanner();
  const { currentDate } = state;
  const monthStart = getStartOfMonth(currentDate);
  const daysInMonth = getDaysInMonth(currentDate);

  // Get the day of week for the first day (0 = Sunday, 1 = Monday, etc.)
  // We need to adjust for Monday start (Monday = 0, Sunday = 6)
  const firstDayOfMonth = monthStart.getDay();
  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  // Create padding for days before the first of the month
  const paddingDays = Array(adjustedFirstDay).fill(null);

  // Calculate total cells needed (padding + days in month)
  const totalCells = paddingDays.length + daysInMonth.length;
  // Calculate trailing empty cells to complete the grid (5 rows = 35 cells)
  const trailingCells = totalCells <= 35 ? 35 - totalCells : 42 - totalCells;
  const trailingPadding = Array(trailingCells).fill(null);

  const handleDayClick = (date: Date) => {
    dispatch({ type: 'SET_DATE', payload: date });
    dispatch({ type: 'SET_VIEW', payload: 'daily' });
  };

  const monthName = MONTHS_FULL[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  return (
    <div className="bg-[#F7F3EB] rounded-2xl p-6 min-h-[calc(100vh-120px)] animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="flex items-baseline gap-3">
          <span className="text-[32px] font-bold text-[#1A1A1A] tracking-tight">{monthName}</span>
          <span className="text-[32px] font-normal text-[#1A1A1A]">{year}</span>
        </h1>
      </div>

      {/* Calendar Grid */}
      <div className="border border-[#E8E2D6] rounded-sm overflow-hidden">
        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-[#E8E2D6]">
          {DAYS_FULL.map((day) => (
            <div
              key={day}
              className="py-3 text-center text-[12px] font-medium text-[#1A1A1A] tracking-wide border-r border-[#E8E2D6] last:border-r-0"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Rows */}
        <div className="grid grid-cols-7">
          {/* Leading padding cells */}
          {paddingDays.map((_, index) => (
            <div
              key={`pad-start-${index}`}
              className="min-h-[100px] border-r border-b border-[#E8E2D6] last:border-r-0 bg-[#F7F3EB]/50"
            />
          ))}

          {/* Actual days */}
          {daysInMonth.map((day, index) => {
            const today = isToday(day);
            const isLastInRow = (paddingDays.length + index + 1) % 7 === 0;

            return (
              <div
                key={day.toISOString()}
                onClick={() => handleDayClick(day)}
                className={cn(
                  'min-h-[100px] p-2 cursor-pointer transition-colors border-b border-[#E8E2D6]',
                  !isLastInRow && 'border-r border-[#E8E2D6]',
                  today ? 'bg-[#EDE8DF]' : 'hover:bg-[#EDE8DF]/50'
                )}
              >
                <div
                  className={cn(
                    'text-[14px] font-medium',
                    today ? 'text-[#1A1A1A] font-bold' : 'text-[#6B6B6B]'
                  )}
                >
                  {day.getDate()}
                </div>
              </div>
            );
          })}

          {/* Trailing padding cells */}
          {trailingPadding.map((_, index) => {
            const cellPosition = paddingDays.length + daysInMonth.length + index + 1;
            const isLastInRow = cellPosition % 7 === 0;

            return (
              <div
                key={`pad-end-${index}`}
                className={cn(
                  'min-h-[100px] border-b border-[#E8E2D6] bg-[#F7F3EB]/50',
                  !isLastInRow && 'border-r border-[#E8E2D6]'
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
