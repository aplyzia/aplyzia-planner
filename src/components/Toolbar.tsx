'use client';

import { usePlanner } from '@/store/PlannerContext';
import { cn } from '@/lib/utils';
import {
  Home,
  Calendar,
  CalendarDays,
  CalendarRange,
  LayoutGrid,
} from 'lucide-react';
import { ViewType } from '@/types';

interface ToolbarProps {
  onHomeClick?: () => void;
}

export function Toolbar({ onHomeClick }: ToolbarProps) {
  const { state, dispatch } = usePlanner();
  const { currentView } = state;

  const views: { id: ViewType; icon: React.ReactNode; label: string }[] = [
    { id: 'daily', icon: <Calendar className="w-5 h-5" strokeWidth={1.5} />, label: 'Daily' },
    { id: 'weekly', icon: <CalendarDays className="w-5 h-5" strokeWidth={1.5} />, label: 'Weekly' },
    { id: 'monthly', icon: <CalendarRange className="w-5 h-5" strokeWidth={1.5} />, label: 'Monthly' },
    { id: 'yearly', icon: <LayoutGrid className="w-5 h-5" strokeWidth={1.5} />, label: 'Yearly' },
  ];

  const handleViewChange = (view: ViewType) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  return (
    <header className="h-14 bg-[#FAFAF5] border-b border-[#E8E2D6] flex items-center px-4">
      {/* Left: Home */}
      <div className="flex items-center gap-1">
        <button
          onClick={onHomeClick}
          className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:bg-[#EDE8DF] rounded-lg transition-colors"
          title="Today"
        >
          <Home className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Center: View Switcher */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center bg-white rounded-xl border border-[#E8E2D6] p-1">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => handleViewChange(view.id)}
              className={cn(
                'px-4 h-9 flex items-center gap-2 rounded-lg transition-colors text-sm font-medium',
                currentView === view.id
                  ? 'bg-[#F7F3EB] text-[#1A1A1A]'
                  : 'text-[#6B6B6B] hover:bg-[#EDE8DF] hover:text-[#1A1A1A]'
              )}
              title={view.label}
            >
              {view.icon}
              <span>{view.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Empty for balance */}
      <div className="w-10" />
    </header>
  );
}
