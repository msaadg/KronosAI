'use client';

import { CalendarViewType } from '../../types';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

interface ViewSelectorProps {
  currentView: CalendarViewType;
  onViewChange: (view: CalendarViewType) => void;
}

export function ViewSelector({ currentView, onViewChange }: ViewSelectorProps) {
  const views: { value: CalendarViewType; label: string }[] = [
    { value: 'day', label: 'Day' },
    { value: 'three-day', label: '3 Days' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ];

  return (
    <div className="flex bg-slate-950/95 rounded-lg p-1 border border-gray-800/40 w-full sm:w-auto">
      {views.map((view) => (
        <Button
          key={view.value}
          variant={currentView === view.value ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onViewChange(view.value)}
          className={cn(
            'text-xs font-medium transition-all flex-1 sm:flex-none',
            currentView === view.value
              ? 'bg-gray-800/80 text-white shadow-sm border-gray-700/60'
              : 'text-gray-300 hover:text-white hover:bg-gray-900/60'
          )}
        >
          <span>{view.label}</span>
        </Button>
      ))}
    </div>
  );
}
