'use client';

import React from 'react';
import { format, isSameDay, addDays, getOrdinalSuffix } from '../../lib/utils';
import { CalendarEvent } from '../../types';
import { cn } from '../../lib/utils';

interface ThreeDayViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
}

export function ThreeDayView({ currentDate, events, onEventClick }: ThreeDayViewProps) {
  const threeDays = [
    currentDate,
    addDays(currentDate, 1),
    addDays(currentDate, 2)
  ];

  const timeSlots = Array.from({ length: 24 }, (_, i) => i);

  const getEventsForDayAndHour = (day: Date, hour: number) => {
    return events.filter(event => {
      const eventDate = event.start instanceof Date ? event.start : new Date(event.start);
      return isSameDay(eventDate, day) && eventDate.getHours() === hour;
    });
  };

  return (
    <div className="bg-slate-950/95 rounded-xl border border-gray-800/40 overflow-hidden">
      {/* Three Day Header */}
      <div className="grid grid-cols-4 border-b border-gray-700/50 bg-gray-900/80">
        <div className="p-2 sm:p-3 lg:p-4 border-r border-gray-700/40"></div>
        {threeDays.map((day, index) => (
          <div key={index} className="p-2 sm:p-3 lg:p-4 text-center border-r border-gray-700/40 last:border-r-0">
            <div className="text-xs sm:text-sm font-semibold text-white">
              <span className="block sm:hidden">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
              <span className="hidden sm:block">{day.toLocaleDateString('en-US', { weekday: 'long' })}</span>
            </div>
            <div className={cn(
              'text-sm sm:text-lg font-bold mt-1',
              isSameDay(day, new Date()) ? 'text-blue-300' : 'text-gray-300'
            )}>
              <span className="block sm:hidden">{day.getDate()}</span>
              <span className="hidden sm:block">
                {day.getDate()}{getOrdinalSuffix(day.getDate())} {format(day, 'MMMM')}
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
            <div key={hour} className="grid grid-cols-4 border-b border-gray-800/40">
              {/* Time Column */}
              <div className="p-2 sm:p-3 text-xs text-gray-400 bg-gray-900/40 border-r border-gray-800/40">
                <span className="block sm:hidden">{hour.toString().padStart(2, '0')}</span>
                <span className="hidden sm:block">{timeString}</span>
              </div>
              
              {/* Day Columns */}
              {threeDays.map((day, dayIndex) => {
                const dayEvents = getEventsForDayAndHour(day, hour);
                
                return (
                  <div key={dayIndex} className="p-1 sm:p-2 min-h-[40px] sm:min-h-[50px] border-r border-gray-800/40 last:border-r-0">
                    <div className="space-y-1">
                      {dayEvents.map(event => {
                        const startDate = event.start instanceof Date ? event.start : new Date(event.start);
                        const timeString = format(startDate, 'HH:mm');
                        
                        return (
                          <div
                            key={event.id}
                            onClick={() => onEventClick?.(event)}
                            className={cn(
                              'p-1 sm:p-2 rounded cursor-pointer transition-colors text-xs',
                              'bg-gradient-to-r text-white',
                              event.source === 'google' && 'from-gray-800 to-gray-950/60 hover:to-gray-800 duration-1000',
                              event.source === 'outlook' && 'from-blue-950 to-gray-950/60 hover:to-blue-950 duration-1000',
                            )}
                          >
                            <div className="font-medium truncate leading-tight">{event.title}</div>
                            <div className="opacity-90 truncate hidden sm:block">{timeString}</div>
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
