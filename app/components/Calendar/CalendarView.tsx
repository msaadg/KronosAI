'use client';

import React, { useState } from 'react';
import { format, getOrdinalSuffix } from '../../lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CalendarEvent, CalendarViewType } from '../../types';
import { Button } from '../ui/Button';
import { ViewSelector } from './ViewSelector';
import { DayView } from './DayView';
import { ThreeDayView } from './ThreeDayView';
import { WeekView } from './WeekView';
import { MonthView } from './MonthView';

interface CalendarViewProps {
  events: CalendarEvent[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
}

export function CalendarView({ events, currentDate, onDateChange, onEventClick }: CalendarViewProps) {
  const [currentView, setCurrentView] = useState<CalendarViewType>('month');

  const navigateDate = (direction: 1 | -1) => {
    const newDate = new Date(currentDate);
    
    switch (currentView) {
      case 'day':
        newDate.setDate(currentDate.getDate() + direction);
        break;
      case 'three-day':
        newDate.setDate(currentDate.getDate() + (direction * 3));
        break;
      case 'week':
        newDate.setDate(currentDate.getDate() + (direction * 7));
        break;
      case 'month':
        newDate.setMonth(currentDate.getMonth() + direction);
        break;
    }
    
    onDateChange(newDate);
  };

  const getDateRangeText = () => {
    switch (currentView) {
      case 'day':
        return `${currentDate.toLocaleDateString('en-US', { weekday: 'long' })}, ${currentDate.getDate()}${getOrdinalSuffix(currentDate.getDate())} ${format(currentDate, 'MMMM')}`;
      case 'three-day':
        const threeDayEnd = new Date(currentDate);
        threeDayEnd.setDate(currentDate.getDate() + 2);
        return `${format(currentDate, 'MMM d')} - ${format(threeDayEnd, 'MMM d, yyyy')}`;
      case 'week':
        const weekStart = new Date(currentDate);
        weekStart.setDate(currentDate.getDate() - currentDate.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`;
      case 'month':
        return format(currentDate, 'MMMM yyyy');
      default:
        return format(currentDate, 'MMMM yyyy');
    }
  };

  const renderCalendarView = () => {
    switch (currentView) {
      case 'day':
        return (
          <DayView
            currentDate={currentDate}
            events={events}
            onEventClick={onEventClick}
          />
        );
      case 'three-day':
        return (
          <ThreeDayView
            currentDate={currentDate}
            events={events}
            onEventClick={onEventClick}
          />
        );
      case 'week':
        return (
          <WeekView
            currentDate={currentDate}
            events={events}
            onEventClick={onEventClick}
          />
        );
      case 'month':
        return (
          <MonthView
            events={events}
            currentDate={currentDate}
            onEventClick={onEventClick}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateDate(-1)}
            className="h-8 w-8 sm:h-10 sm:w-10 text-gray-300 hover:text-white hover:bg-gray-800/50 flex-shrink-0"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white min-w-0 flex-1 sm:min-w-[200px] text-center sm:text-left">
            {getDateRangeText()}
          </h2>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateDate(1)}
            className="h-8 w-8 sm:h-10 sm:w-10 text-gray-300 hover:text-white hover:bg-gray-800/50 flex-shrink-0"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>

        <div className="w-full sm:w-auto">
          <ViewSelector
            currentView={currentView}
            onViewChange={setCurrentView}
          />
        </div>
      </div>

      {/* Calendar Content */}
      {renderCalendarView()}
    </div>
  );
}
