'use client';

import { usePlanner } from '@/store/PlannerContext';
import { ViewType } from '@/types';
import { addDays, addWeeks, addMonths } from '@/lib/utils';
import { formatDate } from '@/lib/dateRecognition';
import { ChevronLeft, ChevronRight, Calendar, List, Grid3X3, LayoutGrid } from 'lucide-react';

const VIEW_ICONS: Record<ViewType, React.ReactNode> = {
  daily: <List className="w-4 h-4" />,
  weekly: <Grid3X3 className="w-4 h-4" />,
  monthly: <Calendar className="w-4 h-4" />,
  yearly: <LayoutGrid className="w-4 h-4" />,
};

export function Header() {
  const { state, dispatch } = usePlanner();
  const { currentView, currentDate } = state;

  const navigatePrevious = () => {
    let newDate: Date;
    switch (currentView) {
      case 'daily':
        newDate = addDays(currentDate, -1);
        break;
      case 'weekly':
        newDate = addWeeks(currentDate, -1);
        break;
      case 'monthly':
        newDate = addMonths(currentDate, -1);
        break;
      case 'yearly':
        newDate = new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), currentDate.getDate());
        break;
    }
    dispatch({ type: 'SET_DATE', payload: newDate });
  };

  const navigateNext = () => {
    let newDate: Date;
    switch (currentView) {
      case 'daily':
        newDate = addDays(currentDate, 1);
        break;
      case 'weekly':
        newDate = addWeeks(currentDate, 1);
        break;
      case 'monthly':
        newDate = addMonths(currentDate, 1);
        break;
      case 'yearly':
        newDate = new Date(currentDate.getFullYear() + 1, currentDate.getMonth(), currentDate.getDate());
        break;
    }
    dispatch({ type: 'SET_DATE', payload: newDate });
  };

  const goToToday = () => {
    dispatch({ type: 'SET_DATE', payload: new Date() });
  };

  const setView = (view: ViewType) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  const getDateDisplay = () => {
    switch (currentView) {
      case 'daily':
        return formatDate(currentDate, 'long');
      case 'weekly': {
        const weekStart = new Date(currentDate);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        return `${formatDate(weekStart, 'medium')} - ${formatDate(weekEnd, 'medium')}`;
      }
      case 'monthly':
        return currentDate.toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        });
      case 'yearly':
        return currentDate.getFullYear().toString();
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Smart Planner</h1>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-4">
          {/* Date Navigation */}
          <div className="flex items-center gap-2">
            <button
              onClick={navigatePrevious}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={goToToday}
              className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Today
            </button>
            <button
              onClick={navigateNext}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Current Date Display */}
          <div className="min-w-[200px] text-center">
            <span className="text-lg font-medium text-gray-900">{getDateDisplay()}</span>
          </div>

          {/* View Switcher */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            {(['daily', 'weekly', 'monthly'] as ViewType[]).map((view) => (
              <button
                key={view}
                onClick={() => setView(view)}
                className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  currentView === view
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {VIEW_ICONS[view]}
                <span className="capitalize">{view}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
