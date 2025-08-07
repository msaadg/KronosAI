'use client';

import React from 'react';
import { format, isSameDay, getOrdinalSuffix } from '../../lib/utils';
import { CalendarEvent } from '../../types';
import { cn } from '../../lib/utils';

interface DayViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
}

export function DayView({ currentDate, events, onEventClick }: DayViewProps) {
  const dayEvents = events.filter(event => {
    const eventDate = event.start instanceof Date ? event.start : new Date(event.start);
    return isSameDay(eventDate, currentDate);
  });

  const timeSlots = Array.from({ length: 24 }, (_, i) => i);

  const getEventsForHour = (hour: number) => {
    return dayEvents.filter(event => {
      const eventDate = event.start instanceof Date ? event.start : new Date(event.start);
      return eventDate.getHours() === hour;
    });
  };

  return (
    <div className="bg-slate-950/95 rounded-xl border border-gray-800/40 overflow-hidden">
      {/* Day Header */}
      <div className="p-3 sm:p-5 lg:p-7 border-b border-gray-700/50 bg-gray-900/80">
        <h3 className="text-lg sm:text-xl font-bold text-white">
          <span>
            {currentDate.toLocaleDateString('en-US', { weekday: 'long' })}, {currentDate.getDate()}{getOrdinalSuffix(currentDate.getDate())} {format(currentDate, 'MMMM')}
          </span>
        </h3>
      </div>

      {/* Time Grid */}
      <div className="overflow-y-auto max-h-[400px] sm:max-h-[450px] lg:max-h-[500px]">
        {timeSlots.map((hour) => {
          const hourEvents = getEventsForHour(hour);
          const timeString = `${hour.toString().padStart(2, '0')}:00`;
          
          return (
            <div key={hour} className="flex border-b border-gray-800/40">
              {/* Time Column */}
              <div className="w-12 sm:w-14 lg:w-16 p-2 sm:p-3 text-xs text-gray-400 bg-gray-900/40 border-r border-gray-800/40">
                <span className="block sm:hidden">{hour.toString().padStart(2, '0')}</span>
                <span className="hidden sm:block">{timeString}</span>
              </div>
              
              {/* Events Column */}
              <div className="flex-1 p-2 sm:p-3 min-h-[50px] sm:min-h-[60px]">
                <div className="space-y-1">
                  {hourEvents.map(event => {
                    const startDate = event.start instanceof Date ? event.start : new Date(event.start);
                    const timeString = format(startDate, 'HH:mm');
                    
                    return (
                      <div
                        key={event.id}
                        onClick={() => onEventClick?.(event)}
                        className={cn(
                          'p-2 sm:p-3 rounded-lg cursor-pointer transition-colors hover:shadow-lg',
                          'bg-gradient-to-r text-white border-l-4',
                          event.source === 'google' && 'from-gray-800 to-gray-950/60 hover:to-gray-800 duration-1000',
                          event.source === 'outlook' && 'from-blue-950 to-gray-950/60 hover:to-blue-950 duration-1000',
                        )}
                      >
                        <div className="font-medium text-sm">{event.title}</div>
                        <div className="text-xs opacity-90">
                          {timeString}
                          {event.location && (
                            <>
                              <span className="hidden sm:inline"> • {event.location}</span>
                              <div className="block sm:hidden mt-1">{event.location}</div>
                            </>
                          )}
                        </div>
                        {event.description && (
                          <div className="text-xs opacity-80 mt-1 hidden sm:block">{event.description}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
