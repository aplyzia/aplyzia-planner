'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { usePlanner } from '@/store/PlannerContext';
import { cn } from '@/lib/utils';
import { Check, Smile } from 'lucide-react';
import { HandwritingCanvas } from './HandwritingCanvas';

const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

interface TaskRowProps {
  id?: string;
  content?: string;
  isCompleted?: boolean;
  onToggle?: () => void;
  onChange?: (content: string) => void;
  onBlur?: () => void;
  placeholder?: string;
}

function TaskRow({ id, content = '', isCompleted = false, onToggle, onChange, onBlur, placeholder }: TaskRowProps) {
  return (
    <div className="h-9 flex items-center gap-3 border-b border-[#E0DAD0] px-1">
      <button
        onClick={onToggle}
        className={cn(
          'w-4 h-4 border rounded-sm flex items-center justify-center flex-shrink-0 transition-colors',
          isCompleted
            ? 'bg-[#333333] border-[#333333]'
            : 'border-[#D8D2C8] hover:border-[#6B6B6B]'
        )}
      >
        {isCompleted && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
      </button>
      <input
        type="text"
        value={content}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        className={cn(
          'flex-1 bg-transparent text-sm outline-none text-[#1A1A1A] placeholder:text-[#D8D2C8]',
          isCompleted && 'line-through text-[#9A9A9A]'
        )}
      />
    </div>
  );
}

function TimeBlockRow({ time, content, onChange, onBlur }: { time: string; content?: string; onChange?: (content: string) => void; onBlur?: () => void }) {
  return (
    <div className="h-9 grid grid-cols-[40px_1fr] border-b border-[#E0DAD0]">
      <div className="text-[11px] text-[#9A9A9A] flex items-center">{time}</div>
      <input
        type="text"
        value={content || ''}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        className="bg-transparent text-sm outline-none text-[#1A1A1A] px-2 border-l border-[#E0DAD0]"
      />
    </div>
  );
}

// Helper to get date key for localStorage
const getDateKey = (date: Date) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

// Storage key prefix
const DAILY_STORAGE_PREFIX = 'smart-planner-daily-';

interface DailyData {
  focusPoints: Array<{ id: string; content: string; completed: boolean }>;
  actionList: Array<{ id: string; content: string; completed: boolean }>;
  timeBlocks: Record<string, string>;
  todaysWin: string[];
  notes: string;
}

const getEmptyDailyData = (): DailyData => ({
  focusPoints: Array(7).fill(null).map((_, i) => ({ id: `fp-${i}`, content: '', completed: false })),
  actionList: Array(14).fill(null).map((_, i) => ({ id: `al-${i}`, content: '', completed: false })),
  timeBlocks: {},
  todaysWin: ['', '', ''],
  notes: '',
});


export function DailyView() {
  const { state } = usePlanner();
  const { currentDate } = state;
  const dateKey = getDateKey(currentDate);

  const [data, setData] = useState<DailyData>(getEmptyDailyData());
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const dayName = DAYS[currentDate.getDay()];
  const dateStr = `${String(currentDate.getMonth() + 1).padStart(2, '0')}/${String(currentDate.getDate()).padStart(2, '0')}`;

  // Load data when date changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DAILY_STORAGE_PREFIX + dateKey);
      if (saved) {
        setData(JSON.parse(saved));
      } else {
        setData(getEmptyDailyData());
      }
    } catch (error) {
      console.error('Failed to load daily data:', error);
      setData(getEmptyDailyData());
    }
  }, [dateKey]);

  // Save data with debounce
  const saveData = useCallback((newData: DailyData) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(DAILY_STORAGE_PREFIX + dateKey, JSON.stringify(newData));
      } catch (error) {
        console.error('Failed to save daily data:', error);
      }
    }, 500);
  }, [dateKey]);

  // Update functions that also save
  const updateFocusPoint = (index: number, content: string) => {
    setData(prev => {
      const newData = {
        ...prev,
        focusPoints: prev.focusPoints.map((item, i) =>
          i === index ? { ...item, content } : item
        )
      };
      saveData(newData);
      return newData;
    });
  };

  const toggleFocusPoint = (index: number) => {
    setData(prev => {
      const newData = {
        ...prev,
        focusPoints: prev.focusPoints.map((item, i) =>
          i === index ? { ...item, completed: !item.completed } : item
        )
      };
      saveData(newData);
      return newData;
    });
  };

  const updateActionItem = (index: number, content: string) => {
    setData(prev => {
      const newData = {
        ...prev,
        actionList: prev.actionList.map((item, i) =>
          i === index ? { ...item, content } : item
        )
      };
      saveData(newData);
      return newData;
    });
  };

  const toggleActionItem = (index: number) => {
    setData(prev => {
      const newData = {
        ...prev,
        actionList: prev.actionList.map((item, i) =>
          i === index ? { ...item, completed: !item.completed } : item
        )
      };
      saveData(newData);
      return newData;
    });
  };

  const updateTimeBlock = (time: string, content: string) => {
    setData(prev => {
      const newData = {
        ...prev,
        timeBlocks: { ...prev.timeBlocks, [time]: content }
      };
      saveData(newData);
      return newData;
    });
  };

  const updateTodaysWin = (index: number, value: string) => {
    setData(prev => {
      const newWins = [...prev.todaysWin];
      newWins[index] = value;
      const newData = { ...prev, todaysWin: newWins };
      saveData(newData);
      return newData;
    });
  };

  const updateNotes = (value: string) => {
    setData(prev => {
      const newData = { ...prev, notes: value };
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
      localStorage.setItem(DAILY_STORAGE_PREFIX + dateKey, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save daily data:', error);
    }
  };

  return (
    <div className="bg-[#F7F3EB] rounded-2xl p-6 min-h-[calc(100vh-120px)] animate-fade-in flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h1 className="flex items-baseline gap-3">
          <span className="text-[32px] font-bold text-[#1A1A1A] tracking-tight">{dayName}</span>
          <span className="text-[32px] font-normal text-[#1A1A1A]">{dateStr}</span>
        </h1>
      </div>

      {/* Three Column Layout */}
      <div className="flex-1 grid grid-cols-[280px_320px_1fr] gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Focus Points */}
          <div>
            <div className="flex items-baseline gap-3 mb-2">
              <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#1A1A1A] uppercase">
                FOCUS POINTS
              </h2>
              <span className="text-[12px] text-[#6B6B6B]">Most important tasks.</span>
            </div>
            <div className="border border-[#E8E2D6] rounded-sm bg-white/30">
              {data.focusPoints.map((item, index) => (
                <TaskRow
                  key={item.id}
                  content={item.content}
                  isCompleted={item.completed}
                  onToggle={() => toggleFocusPoint(index)}
                  onChange={(content) => updateFocusPoint(index, content)}
                  onBlur={handleBlur}
                />
              ))}
            </div>
          </div>

          {/* Time Block */}
          <div>
            <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#1A1A1A] uppercase mb-2">
              TIME BLOCK
            </h2>
            <div className="border border-[#E8E2D6] rounded-sm bg-white/30">
              {['6:00', '8:00', '10:00', '12:00', '2:00', '4:00', '6:00'].map((time, i) => (
                <TimeBlockRow
                  key={time + i}
                  time={time}
                  content={data.timeBlocks[time + i]}
                  onChange={(content) => updateTimeBlock(time + i, content)}
                  onBlur={handleBlur}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center Column - Action List */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#1A1A1A] uppercase">
              ACTION LIST
            </h2>
            <Smile className="w-4 h-4 text-[#888888]" />
          </div>
          <div className="border border-[#E8E2D6] rounded-sm bg-white/30">
            {data.actionList.map((item, index) => (
              <TaskRow
                key={item.id}
                content={item.content}
                isCompleted={item.completed}
                onToggle={() => toggleActionItem(index)}
                onChange={(content) => updateActionItem(index, content)}
                onBlur={handleBlur}
              />
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Notes */}
          <div>
            <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#1A1A1A] uppercase mb-2">
              NOTES
            </h2>
            <HandwritingCanvas
              className="h-[320px]"
              initialText={data.notes}
              onTextRecognized={(text) => updateNotes(text)}
              placeholder="Write your notes here..."
            />
          </div>

          {/* Today's Win */}
          <div>
            <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#1A1A1A] uppercase mb-2">
              TODAY'S WIN
            </h2>
            <div className="space-y-0">
              {data.todaysWin.map((line, i) => (
                <div key={i} className="h-9 border-b border-[#E0DAD0]">
                  <input
                    type="text"
                    value={line}
                    onChange={(e) => updateTodaysWin(i, e.target.value)}
                    onBlur={handleBlur}
                    className="w-full h-full bg-transparent text-sm outline-none text-[#1A1A1A] px-1"
                    placeholder={i === 0 ? "What went well today?" : ""}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
