'use client';

import { usePlanner } from '@/store/PlannerContext';
import { Sidebar } from './Sidebar';
import { Toolbar } from './Toolbar';
import { DailyView } from './DailyView';
import { WeeklyView } from './WeeklyView';
import { MonthlyView } from './MonthlyView';
import { YearlyView } from './YearlyView';
import { NotificationBanner } from './NotificationBanner';
import { useNotifications } from '@/hooks/useNotifications';

export function Planner() {
  const { state, dispatch } = usePlanner();
  const { currentView, isInitialized } = state;

  // Initialize notification checking
  useNotifications();

  const handleHomeClick = () => {
    dispatch({ type: 'SET_DATE', payload: new Date() });
    dispatch({ type: 'SET_VIEW', payload: 'daily' });
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#FAFAF5] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-[#1A1A1A] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#6B6B6B] text-sm">Loading your planner...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF5] flex">
      <NotificationBanner />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <Toolbar onHomeClick={handleHomeClick} />

        {/* Content */}
        <main className="flex-1 p-4 overflow-auto">
          {currentView === 'daily' && <DailyView />}
          {currentView === 'weekly' && <WeeklyView />}
          {currentView === 'monthly' && <MonthlyView />}
          {currentView === 'yearly' && <YearlyView />}
        </main>
      </div>
    </div>
  );
}
