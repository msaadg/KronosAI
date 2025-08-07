'use client';

import React, { useMemo } from 'react';
import { format, startOfWeek, addDays, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval } from '../../lib/utils';
import { CalendarEvent } from '../../types';
import { cn } from '../../lib/utils';

interface MonthViewProps {
  events: CalendarEvent[];
  currentDate: Date;
  onEventClick?: (event: CalendarEvent) => void;
}

export function MonthView({ events, currentDate, onEventClick }: MonthViewProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarDays = eachDayOfInterval({
    start: startOfWeek(monthStart),
    end: addDays(startOfWeek(endOfMonth(currentDate)), 41) // 6 weeks
  }).slice(0, 42);

  const eventsByDate = useMemo(() => {
    const eventMap = new Map<string, CalendarEvent[]>();
    events.forEach(event => {
      // Ensure event.start is a valid Date object
      const startDate = event.start instanceof Date ? event.start : new Date(event.start);
      
      // Check if the date is valid
      if (isNaN(startDate.getTime())) {
        console.warn('Invalid date found in event:', event);
        return; // Skip this event if date is invalid
      }
      
      const dateKey = format(startDate, 'yyyy-MM-dd');
      if (!eventMap.has(dateKey)) {
        eventMap.set(dateKey, []);
      }
      eventMap.get(dateKey)!.push(event);
    });
    return eventMap;
  }, [events]);

  return (
    <div className="bg-slate-950/95 rounded-xl border border-gray-800/40 overflow-hidden">
      {/* Days of Week */}
      <div className="grid grid-cols-7 border-b border-gray-700/50 bg-gray-900/80">
        {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
          <div key={day} className="p-2 sm:p-3 lg:p-4 text-center text-xs sm:text-sm font-semibold text-gray-300 border-r border-gray-700/40 last:border-r-0">
            <span className="hidden md:inline">{day}</span>
            <span className="md:hidden">{day.slice(0, 3)}</span>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => {
          const dateKey = format(day, 'yyyy-MM-dd');
          const dayEvents = eventsByDate.get(dateKey) || [];
          const isCurrentMonth = day.getMonth() === currentDate.getMonth();
          const isToday = isSameDay(day, new Date());
          
          return (
            <div
              key={index}
              className={cn(
                'min-h-[60px] sm:min-h-[70px] lg:min-h-[82px] p-1 sm:p-2 lg:p-3 border-r border-b border-gray-800/40 last:border-r-0',
                !isCurrentMonth && 'bg-gray-950/60 text-gray-400',
                isToday && 'bg-gray-800/40 border-gray-600/60'
              )}
            >
              <div className={cn(
                'text-xs sm:text-sm font-medium mb-1 sm:mb-2',
                isToday ? 'text-blue-300 font-bold' : isCurrentMonth ? 'text-white' : 'text-gray-400'
              )}>
                {format(day, 'd')}
              </div>
              
              <div className="space-y-1">
                {dayEvents.length === 1 ? (
                  // Show single event details
                  dayEvents.map(event => {
                    // Ensure event.start is a valid Date object for formatting
                    const startDate = event.start instanceof Date ? event.start : new Date(event.start);
                    const timeString = isNaN(startDate.getTime()) ? '' : format(startDate, 'HH:mm');
                    
                    return (
                      <div
                        key={event.id}
                        onClick={() => onEventClick?.(event)}
                        className={cn(
                          'text-xs p-1 sm:p-2 rounded cursor-pointer transition-colors',
                          'bg-gradient-to-r text-white truncate',
                          event.source === 'google' && 'from-gray-800 to-gray-950/60 hover:to-gray-800 duration-1000',
                          event.source === 'outlook' && 'from-blue-950 to-gray-950/60 hover:to-blue-950 duration-1000',
                        )}
                      >
                        <div className="hidden sm:block">
                          {timeString && <span className="font-medium">{timeString}</span>}
                        </div>
                        <div className="truncate text-xs">{event.title}</div>
                      </div>
                    );
                  })
                ) : dayEvents.length > 1 ? (
                  // Show event count for multiple events
                  <div className="text-xs text-blue-300 p-1 sm:p-2 bg-slate-800/40 rounded cursor-pointer hover:bg-slate-700/40 transition-colors">
                    {dayEvents.length} events
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
