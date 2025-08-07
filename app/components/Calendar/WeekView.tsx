'use client';

import React from 'react';
import { format, isSameDay, startOfWeek, addDays, getOrdinalSuffix } from '../../lib/utils';
import { CalendarEvent } from '../../types';
import { cn } from '../../lib/utils';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
}

export function WeekView({ currentDate, events, onEventClick }: WeekViewProps) {
  const weekStart = startOfWeek(currentDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const timeSlots = Array.from({ length: 24 }, (_, i) => i);

  const getEventsForDayAndHour = (day: Date, hour: number) => {
    return events.filter(event => {
      const eventDate = event.start instanceof Date ? event.start : new Date(event.start);
      return isSameDay(eventDate, day) && eventDate.getHours() === hour;
    });
  };

  return (
    <div className="bg-slate-950/95 rounded-xl border border-gray-800/40 overflow-hidden">
      {/* Week Header */}
      <div className="grid grid-cols-8 border-b border-gray-700/50 bg-gray-900/80">
        <div className="p-2 sm:p-3 border-r border-gray-700/40"></div>
        {weekDays.map((day, index) => (
          <div key={index} className="p-1 sm:p-2 lg:p-3 text-center border-r border-gray-700/40 last:border-r-0">
            <div className="text-xs font-medium text-gray-400">
              <span className="block sm:hidden">{day.toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
              <span className="hidden sm:block lg:hidden">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
              <span className="hidden lg:block">{day.toLocaleDateString('en-US', { weekday: 'long' })}</span>
            </div>
            <div className={cn(
              'text-xs sm:text-sm font-bold mt-1',
              isSameDay(day, new Date()) ? 'text-blue-300' : 'text-gray-300'
            )}>
              <span className="block sm:hidden">{day.getDate()}</span>
              <span className="hidden sm:block">
                {day.getDate()}{getOrdinalSuffix(day.getDate())} <span className="hidden lg:inline">{format(day, 'MMMM')}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Time Grid */}
      <div className="overflow-y-auto max-h-[400px] sm:max-h-[450px] lg:max-h-[500px]">
        {timeSlots.map((hour) => {
          const timeString = `${hour.toString().padStart(2, '0')}:00`;
          
          return (
            <div key={hour} className="grid grid-cols-8 border-b border-gray-800/40">
              {/* Time Column */}
              <div className="p-1 sm:p-2 text-xs text-gray-400 bg-gray-900/40 border-r border-gray-800/40">
                <span className="block sm:hidden">{hour.toString().padStart(2, '0')}</span>
                <span className="hidden sm:block">{timeString}</span>
              </div>
              
              {/* Day Columns */}
              {weekDays.map((day, dayIndex) => {
                const dayEvents = getEventsForDayAndHour(day, hour);
                
                return (
                  <div key={dayIndex} className="p-0.5 sm:p-1 min-h-[30px] sm:min-h-[35px] lg:min-h-[40px] border-r border-gray-800/40 last:border-r-0">
                    <div className="space-y-1">
                      {dayEvents.map(event => {
                        const startDate = event.start instanceof Date ? event.start : new Date(event.start);
                        const timeString = format(startDate, 'HH:mm');
                        
                        return (
                          <div
                            key={event.id}
                            onClick={() => onEventClick?.(event)}
                            className={cn(
                              'p-0.5 sm:p-1 rounded cursor-pointer transition-colors text-xs',
                              'bg-gradient-to-r text-white',
                              event.source === 'google' && 'from-gray-800 to-gray-950/60 hover:to-gray-800 duration-1000',
                              event.source === 'outlook' && 'from-blue-950 to-gray-950/60 hover:to-blue-950 duration-1000',
                            )}
                          >
                            <div className="font-medium truncate text-xs leading-tight">{event.title}</div>
                            <div className="opacity-90 text-xs hidden sm:block">{timeString}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
