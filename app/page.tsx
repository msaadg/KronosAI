'use client';

import { useState } from 'react';
import { CalendarView } from './components/Calendar/CalendarView';
import { ChatInterface } from './components/Chat/ChatInterface';
import { Header } from './components/Layout/Header';
import { CalendarEvent } from './types';

// Mock data for demonstration
const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Team Meeting',
    start: new Date(2025, 7, 8, 10, 0), // August 8, 2025, 10:00 AM
    end: new Date(2025, 7, 8, 11, 0),
    description: 'Weekly team sync',
    location: 'Conference Room A',
    source: 'google',
  },
  {
    id: '2',
    title: 'Doctor Appointment',
    start: new Date(2025, 7, 12, 14, 30), // August 12, 2025, 2:30 PM
    end: new Date(2025, 7, 12, 15, 30),
    location: 'Medical Center',
    source: 'outlook',
  },
  {
    id: '3',
    title: 'Client Call',
    start: new Date(2025, 7, 8, 15, 0), // August 8, 2025, 3:00 PM (same day as Team Meeting)
    end: new Date(2025, 7, 8, 16, 0),
    description: 'Quarterly review with client',
    location: 'Video Conference',
    source: 'google',
  },
  {
    id: '6',
    title: 'Lunch Meeting',
    start: new Date(2025, 7, 10, 12, 30), // August 10, 2025, 12:30 PM (same day as workout)
    end: new Date(2025, 7, 10, 13, 30),
    description: 'Business lunch',
    location: 'Restaurant Downtown',
    source: 'outlook',
  },
  {
    id: '7',
    title: 'Project Review',
    start: new Date(2025, 7, 10, 16, 0), // August 10, 2025, 4:00 PM (same day)
    end: new Date(2025, 7, 10, 17, 30),
    description: 'Monthly project status review',
    location: 'Conference Room B',
    source: 'google',
  },
];

export default function HomePage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events] = useState<CalendarEvent[]>(mockEvents);

  const handleEventClick = (event: CalendarEvent) => {
    console.log('Event clicked:', event);
    // TODO: Open event details modal
  };

  const handleDateChange = (date: Date) => {
    setCurrentDate(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-950 to-black">
      <Header />
      
      <main className="container mx-auto px-2 sm:px-4 py-3 sm:py-5">
        <div className="max-w-7xl mx-auto">
          {/* Calendar and Chat Section */}
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
            {/* Calendar */}
            <div className="lg:col-span-2 order-1">
              <div className="bg-slate-950/90 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-800/30 p-3 sm:p-4 lg:p-6">
                <CalendarView
                  events={events}
                  currentDate={currentDate}
                  onDateChange={handleDateChange}
                  onEventClick={handleEventClick}
                />
              </div>
            </div>

            {/* Chatbot */}
            <div className="lg:col-span-1 order-2 lg:order-2">
              <div className="h-full">
                <ChatInterface onEventCreated={() => {}} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
