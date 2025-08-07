'use client';

import { ChevronDown, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/app/components/ui/Button';
import Image from 'next/image';

export function Header() {
  const [isConnected, setIsConnected] = useState(false);
  const [connectedService, setConnectedService] = useState<'google' | 'outlook' | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleConnect = (service: 'google' | 'outlook') => {
    // Simulate connection (replace with actual OAuth logic)
    setIsConnected(true);
    setConnectedService(service);
    setShowDropdown(false);
    console.log(`Connecting to ${service} Calendar...`);
  };

  const handleSignOut = () => {
    setIsConnected(false);
    setConnectedService(null);
    console.log('Signing out...');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="relative z-30 bg-slate-950/95 backdrop-blur-sm border-b border-gray-800/40">
      <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1 sm:flex-none">
            <div className="flex items-center justify-center flex-shrink-0">
              <Image src="/kronos.png" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full mt-1 sm:mt-2" alt="Kronos"
                width={300}
                height={300} 
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-white truncate">Kronos</h1>
              <p className="text-xs text-gray-300 hidden sm:block">King of Titans (Calendars) and the God of Time</p>
            </div>
          </div>

          {/* Connection Status & Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            {isConnected ? (
              <div className="flex items-center space-x-2 sm:space-x-3">
                {/* Connected Status */}
                <div className="flex items-center space-x-2 px-2 sm:px-3 py-1 sm:py-2 bg-slate-950/95 border border-gray-800/60 rounded-lg">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-xs sm:text-sm text-gray-300 capitalize hidden sm:inline">
                    {connectedService} Connected
                  </span>
                  <span className="text-xs p-2 text-gray-300 capitalize sm:hidden">
                    {connectedService}
                  </span>
                </div>

                {/* Sign Out Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSignOut}
                  className="border-gray-800/60 hover:bg-gray-900/60 text-gray-300 hover:text-white text-xs sm:text-sm px-2 sm:px-3"
                >
                  <LogOut className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Sign Out</span>
                </Button>
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                {/* Connect Calendar Dropdown */}
                <Button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="bg-slate-950/95 hover:bg-gray-800/80 text-white border border-gray-800/60 text-xs sm:text-sm px-2 sm:px-3"
                >
                  <span className="hidden sm:inline">Connect Calendar</span>
                  <span className="sm:hidden">Connect</span>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
                </Button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 sm:w-52 bg-slate-950/95 border border-gray-800/60 rounded-lg shadow-lg z-50">
                    <div className="py-2">
                      <button
                        onClick={() => handleConnect('google')}
                        className="w-full px-3 sm:px-4 py-2 text-left text-gray-300 hover:bg-gray-900/60 hover:text-white transition-colors flex items-center text-sm"
                      >
                        <div className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 bg-red-500 rounded-sm flex items-center justify-center">
                          <span className="text-white text-xs font-bold">G</span>
                        </div>
                        <span>Google Calendar</span>
                      </button>
                      <button
                        onClick={() => handleConnect('outlook')}
                        className="w-full px-3 sm:px-4 py-2 text-left text-gray-300 hover:bg-gray-900/60 hover:text-white transition-colors flex items-center text-sm"
                      >
                        <div className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 bg-blue-500 rounded-sm flex items-center justify-center">
                          <span className="text-white text-xs font-bold">O</span>
                        </div>
                        <span>Outlook Calendar</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
